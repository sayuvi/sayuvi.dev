#!/usr/bin/env python3

import argparse, json, re, shutil, struct, sys
from pathlib import Path

KEYS = ("id", "title", "slug", "date", "summary", "category", "difficulty", "tags", "tools")
SLUG = re.compile(r"[a-z0-9]+(-[a-z0-9]+)*")
SECRETS = {
    "private key": r"-----BEGIN [A-Z ]*PRIVATE KEY-----",
    "token": r"\b(ghp_[A-Za-z0-9]{20,}|github_pat_\w{20,}|AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9_-]{20,}|\d{8,10}:[A-Za-z0-9_-]{35})",
    "home path": r"(/home/|/Users/|[A-Z]:\\Users\\)[\w.-]+",
    "email": r"\b[\w.+-]+@[\w-]+\.[a-z]{2,}\b",
    "private IP": r"\b(10\.\d+|192\.168|172\.(1[6-9]|2\d|3[01]))\.\d+\.\d+\b",
}

class Bad(Exception): pass

def frontmatter(text):
    m = re.match(r"\A---\r?\n(.*?)\r?\n---\r?\n(.*)\Z", text, re.S)
    if not m: raise Bad("no frontmatter")
    data, key = {}, None
    for line in m[1].splitlines():
        item = re.match(r"\s+-\s+(.*)", line)
        if item and key:
            if not isinstance(data[key], list): data[key] = []
            data[key].append(item[1].strip().strip("\"'")); continue
        kv = re.match(r"([\w-]+):\s*(.*)", line)
        if not kv: continue
        key, v = kv[1], kv[2].strip()
        if v.startswith("[") and v.endswith("]"):
            data[key] = [x.strip().strip("\"'") for x in v[1:-1].split(",") if x.strip()]
        else:
            data[key] = v.strip("\"'")
    return data, m[2]

def clean_image(path):
    b = path.read_bytes()
    if b[:8] == b"\x89PNG\r\n\x1a\n":
        out, i = b[:8], 8
        while i + 12 <= len(b):
            n = struct.unpack(">I", b[i:i+4])[0]
            kind = b[i+4:i+8]
            if kind in (b"IHDR", b"PLTE", b"IDAT", b"IEND", b"tRNS", b"gAMA", b"sRGB", b"cHRM", b"iCCP", b"pHYs"):
                out += b[i:i+12+n]
            i += 12 + n
            if kind == b"IEND": return out
        raise Bad(f"broken PNG: {path.name}")
    if b[:2] == b"\xff\xd8":
        out, i = b[:2], 2
        while i + 4 <= len(b) and b[i] == 0xFF:
            marker = b[i+1]
            n = struct.unpack(">H", b[i+2:i+4])[0]
            if marker == 0xDA: return out + b[i:b.rfind(b"\xff\xd9")+2]
            if not (0xE1 <= marker <= 0xEF or marker == 0xFE): out += b[i:i+2+n]
            i += 2 + n
    raise Bad(f"not a valid PNG/JPEG: {path.name}")

def build(folder, deny):
    note = folder / "index.md"
    if folder.is_symlink() or note.is_symlink() or not note.is_file(): return None
    text = note.read_text(encoding="utf-8-sig")
    meta, body = frontmatter(text)
    if meta.get("publish") != "true" or meta.get("status") != "ready": return None
    slug = meta.get("slug", "")
    if not SLUG.fullmatch(slug) or slug != folder.name: raise Bad("slug must match folder name")
    if not re.fullmatch(r"SYV-\d{4}-\d{3,}", meta.get("id", "")): raise Bad("id must look like SYV-2026-001")
    for k in ("title", "date", "summary"):
        if not meta.get(k): raise Bad(f"empty field: {k}")
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", meta["date"]): raise Bad("date must be YYYY-MM-DD")
    if re.search(r"^[> \t]*(```|~~~)\s*(dataview|dataviewjs|base|tasks)\b", body, re.M):
        raise Bad("dynamic block (dataview/base/tasks/templater)")
    code = []
    def stash(m):
        code.append(m[0]); return f"\x00{len(code)-1}\x00"
    if "\x00" in body: raise Bad("NUL byte in note")
    body = re.sub(r"^([> \t]*)(`{3,}|~{3,}).*?^[> \t]*\2[ \t]*$|(?<!`)`[^`\n]+`(?!`)", stash, body, flags=re.M | re.S)
    body = re.sub(r"%%.*?%%", "", body, flags=re.S)
    body = re.sub(r"<!--.*?-->", "", body, flags=re.S)
    if "%%" in body: raise Bad("unclosed %% comment")
    images = {}
    def image(name, alt=""):
        name = name.strip()
        name = name[4:] if name.startswith("img/") else name
        src = folder / "img" / name
        if Path(name).name != name or src.suffix.lower() not in (".png", ".jpg", ".jpeg"):
            raise Bad(f"image not allowed: {name}")
        if (folder / "img").is_symlink() or src.is_symlink() or not src.is_file():
            raise Bad(f"image must be inside this report img/: {name}")
        new = f"{len(images)+1:02d}{src.suffix.lower()}" if name not in images else images[name][0]
        images.setdefault(name, (new, clean_image(src)))
        alt = alt.replace("[", "").replace("]", "").strip()
        return f"![{alt}](/reports/{slug}/{images[name][0]})"
    wiki_alt = lambda m: "" if (m[2] or "").strip().isdigit() else (m[2] or "")
    body = re.sub(r"!\[\[([^\]|]+)(?:\|([^\]]*))?\]\]", lambda m: image(m[1], wiki_alt(m)), body)
    body = re.sub(r"!\[([^\]]*)\]\((?!/reports/|https://)([^)]+)\)", lambda m: image(m[2].replace("%20", " "), m[1]), body)
    body = re.sub(r"\[\[([^\]|]+)\|([^\]]+)\]\]", r"\2", body)
    body = re.sub(r"\[\[([^\]#|]+)[^\]]*\]\]", lambda m: m[1].split("/")[-1], body)
    if "<%" in body: raise Bad("unprocessed templater tag")
    body = re.sub(r"\x00(\d+)\x00", lambda m: code[int(m[1])], body)
    public = {k: meta[k] for k in KEYS if k in meta}
    front = "".join(f"{k}: {json.dumps(v, ensure_ascii=False)}\n" for k, v in public.items())
    result = f"---\n{front}---\n{body.strip()}\n"
    for label, rx in SECRETS.items():
        hit = re.search(rx, result, re.I)
        if hit: raise Bad(f"possible {label}: {hit[0][:12]}...")
    for word in deny:
        if word.lower() in result.lower(): raise Bad(f"denylisted word: {word}")
    return slug, result, images

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--reports", required=True, type=Path)
    ap.add_argument("--site", required=True, type=Path)
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--allow-empty", action="store_true", help="allow wiping all reports from the site")
    a = ap.parse_args()
    src = a.reports.resolve()
    if src.name != "Reports" or src.parent.name != "Reverse": sys.exit("--reports must be .../Reverse/Reports")
    if not (a.site / "package.json").is_file(): sys.exit("--site must be the Next.js project root")
    denyfile = Path(__file__).with_name("denylist.txt")
    if not denyfile.is_file(): sys.exit("create scripts/denylist.txt (copy denylist.example.txt)")
    deny = [l.strip() for l in denyfile.read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#")]
    done, errors, ids = [], [], set()
    for folder in sorted(p for p in src.iterdir() if p.is_dir()):
        try:
            r = build(folder, deny)
            if r:
                rid = frontmatter((folder / "index.md").read_text(encoding="utf-8-sig"))[0]["id"]
                if rid in ids: raise Bad(f"duplicate id {rid}")
                ids.add(rid); done.append(r)
        except (Bad, OSError, UnicodeError, struct.error) as e:
            errors.append(f"{folder.name}: {e}")
    for e in errors: print("BLOCKED", e)
    for slug, _, imgs in done: print("OK", slug, f"({len(imgs)} img)")
    if errors: sys.exit("Nothing written. Fix blocked reports first.")
    if not a.apply: return print("Dry run. Add --apply to write.")
    content, public = a.site / "content/reports", a.site / "public/reports"
    if not done and (any(content.glob("*.md")) if content.exists() else False) and not a.allow_empty:
        sys.exit("No report is ready, but the site has some. Refusing to wipe them (use --allow-empty).")
    for d in (content, public):
        stage = d.with_name(d.name + ".new")
        if stage.exists(): shutil.rmtree(stage)
        stage.mkdir(parents=True)
    for slug, text, imgs in done:
        (content.with_name("reports.new") / f"{slug}.md").write_text(text, encoding="utf-8")
        for new, data in imgs.values():
            (public.with_name("reports.new") / slug).mkdir(exist_ok=True)
            (public.with_name("reports.new") / slug / new).write_bytes(data)
    for d in (content, public):
        stage = d.with_name(d.name + ".new")
        (stage / ".gitkeep").touch()
        if d.exists(): shutil.rmtree(d)
        stage.rename(d)
    print("Written. Check git diff before push.")

if __name__ == "__main__": main()