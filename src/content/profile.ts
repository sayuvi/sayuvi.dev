import type { Profile } from "./types";

export const profile: Profile = {
  handle: "sayuvi",
  kana: "サユヴィ",
  verticalText: "セキュリティ ・ 組込み ・ 2026",
  tagline: "I build secure software and firmware, from microcontrollers to the web.",
  focus: "Security · Embedded",
  email: "hello@sayuvi.dev",
  timezones: [
    { label: "Kyoto, Japan", tz: "Asia/Tokyo" },
    { label: "UTC", tz: "UTC" },
  ],
  lead: "Security minded developer working close to the metal: firmware, reverse engineering and the tools around them.",
  facts: [
    { label: "Focus", value: "Cyber security, embedded systems, tooling" },
    { label: "Now", value: "Firmware, reverse engineering, Unreal Engine 5" },
    { label: "Languages", value: "Ukrainian, Russian, English" },
  ],
  statements: [
    "Security is not a feature you add at the end. It is a way of thinking: what a system trusts, how it fails and who can break it.",
    "I like knowing how things work underneath, from a register on a microcontroller to a packet on the wire.",
  ],
};
