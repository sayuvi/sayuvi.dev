import type { Profile } from "./types";

export const profile: Profile = {
  handle: "sayuvi!",
  kana: "サユヴィ",
  verticalText: "静寂 ・ 精密 ・ 探究",
  tagline: "Quietly exploring what lies beneath.",
  focus: "Embedded · Security",
  email: "hello@sayuvi.dev",
  timezones: [
    { label: "Kyoto, Japan", tz: "Asia/Tokyo" },
    { label: "UTC", tz: "UTC" },
  ],
  lead: "Embedded developer with an interest in the unseen layers of technology — firmware, system architecture and cybersecurity.",
  facts: [
    { label: "専門 / Expertise", value: "Embedded Systems · Firmware · Security" },
    { label: "現在 / Current", value: "Embedded Development · Security Research" },
    { label: "言語 / Languages", value: "Ukrainian · Russian · English" },
  ],
  statements: [
    "I find beauty in understanding the details that often go unnoticed.",

    "From firmware to system security, I explore the structures beneath the surface and the principles that make technology work.",
  ],
};
