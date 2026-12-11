import type { ToolGroup } from "./types";

export const languages = ["C", "C++", "Rust", "Python", "TypeScript"] as const;

export const toolGroups: readonly ToolGroup[] = [
  {
    title: "組込み · Embedded",
    items: [
      "STM32CubeIDE",
      "STM32CubeMX",
      "STM32CubeProgrammer",
      "ESP-IDF",
      "PlatformIO",
      "FreeRTOS",
      "Zephyr RTOS",
      "CMake",
    ],
  },
  {
    title: "デバッグ · Debugging",
    items: ["GDB", "J-Link", "SEGGER Ozone", "OpenOCD", "ST-LINK", "Wireshark", "Saleae Logic"],
  },
  {
    title: "解析 · Reverse Engineering",
    items: ["Ghidra", "IDA Pro", "x64dbg", "WinDbg", "Binary Ninja", "Binwalk", "Frida"],
  },
  {
    title: "保護 · Cybersecurity",
    items: ["Burp Suite", "Nmap", "Metasploit", "OWASP ZAP", "YARA", "Volatility", "Ghidra"],
  },
  {
    title: "開発 · Development",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Node.js",
      "Bun",
      "Python",
      "aiogram",
    ],
  },
  {
    title: "基盤 · Infrastructure",
    items: ["Linux", "Git", "Docker", "GitHub Actions", "PostgreSQL", "Redis", "Dokploy"],
  },
];
