"use client";

import Image from "next/image";
import { useRef } from "react";
import { profile } from "@/content/profile";
import { Container } from "./container";

const LINKS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
] as const;

const SECTION_IDS = ["top", ...LINKS.map((link) => link.id)];

export function Nav() {
  const header = useRef<HTMLElement>(null);

  return (
    <header ref={header} className="fixed inset-x-0 top-3 z-50 md:top-4">
      <Container className="grid items-center justify-items-center md:grid-cols-[1fr_auto_1fr]">
        <a href="#top" className="hidden items-center gap-2.5 justify-self-start text-sm font-medium md:flex">
          <Image
            src="/images/logo.jpg"
            alt="Profile"
            width={30}
            height={30}
            className="grid size-7.5 place-items-center rounded-md"
          />
          {profile.handle}
        </a>
      </Container>
    </header>
  );
}
