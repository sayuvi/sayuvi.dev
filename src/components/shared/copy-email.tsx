"use client";

import { Copy01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <a
        href={`mailto:${email}`}
        className="text-[clamp(1.75rem,7.4vw,5rem)] font-medium leading-none tracking-tight transition-colors hover:text-vermilion"
      >
        {email}
      </a>
      <Button variant="outline" size="sm" onClick={copy} aria-live="polite">
        <Icon icon={copied ? Tick02Icon : Copy01Icon} />
        {copied ? "Copied" : "Copy"}
      </Button>
    </div>
  );
}
