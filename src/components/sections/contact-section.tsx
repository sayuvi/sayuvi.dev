import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { Flicker } from "@/components/effects/loops";
import { Reveal } from "@/components/effects/reveal";
import { Mountains } from "@/components/graphics/mountains";
import { Torii } from "@/components/graphics/torii";
import { Section } from "@/components/layout/section";
import { Clock } from "@/components/shared/clock";
import { CopyEmail } from "@/components/shared/copy-email";
import { Icon } from "@/components/ui/icon";
import { links } from "@/content/links";
import { profile } from "@/content/profile";

function Backdrop() {
  return (
    <>
      <div className="bg-aurora pointer-events-none absolute inset-0" />
      <div className="mask-fade-x pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-(--mountain-h) max-w-[2200px]">
        <Mountains />
      </div>
    </>
  );
}

export function ContactSection() {
  return (
    <Section
      id="contact"
      kanji="連絡"
      label="Contact"
      className="[--mountain-h:max(9rem,min(22.5vw,495px))] pb-[calc(var(--mountain-h)*0.8+3rem)]"
      background={<Backdrop />}
    >
      <Reveal>
        <p className="mb-6 max-w-md text-muted-foreground">
          For projects, security questions or just to say hi. Email is the fastest way.
        </p>
        <CopyEmail email={profile.email} />
      </Reveal>

      <ul className="mt-14 border-t border-border md:mt-16">
        {links.map((link, i) => (
          <li key={link.name} className="border-b border-border">
            <Reveal delay={i * 0.06} y={14}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 transition-all hover:pl-3"
              >
                <span className="text-xl font-medium transition-colors group-hover:text-vermilion md:text-2xl">
                  {link.name}
                </span>
                <span className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                  <span className="hidden sm:inline">{link.handle}</span>
                  <Icon
                    icon={ArrowUpRight01Icon}
                    className="size-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-vermilion"
                  />
                </span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-14 flex items-end justify-between gap-6">
        <div className="flex items-end gap-5">
          <Flicker>
            <Torii className="h-14 w-auto text-vermilion" />
          </Flicker>
          <Clock tz={profile.timezones[0].tz} label={profile.timezones[0].label} />
        </div>
        <a
          href="#top"
          className="font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          Back to top ↑
        </a>
      </Reveal>
    </Section>
  );
}
