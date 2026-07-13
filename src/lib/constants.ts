import type { TemplateOption } from "./types";

export const TIMEZONES = [
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Phoenix",
  "Pacific/Honolulu",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Asia/Tokyo",
  "Asia/Shanghai",
  "Asia/Kolkata",
  "Australia/Sydney",
  "UTC",
];

export const TIME_OPTIONS: string[] = [];
for (let h = 6; h <= 22; h++) {
  for (let m = 0; m < 60; m += 30) {
    const hour12 = h > 12 ? h - 12 : h === 0 ? 12 : h;
    const ampm = h >= 12 ? "PM" : "AM";
    const timeStr = `${hour12}:${m.toString().padStart(2, "0")} ${ampm}`;
    TIME_OPTIONS.push(timeStr);
  }
}

export const TEMPLATES: TemplateOption[] = [
  {
    id: "email-formal",
    label: "Formal Email",
    icon: "Mail",
    description: "Professional email with greetings and sign-off",
  },
  {
    id: "email-casual",
    label: "Casual Email",
    icon: "MessageSquare",
    description: "Friendly email, less formal tone",
  },
  {
    id: "slack",
    label: "Slack/Chat",
    icon: "MessageCircle",
    description: "Quick message for chat apps",
  },
  {
    id: "brief",
    label: "Just the Times",
    icon: "Clock",
    description: "Clean list of available times only",
  },
];

export const STORAGE_KEYS = {
  SLOTS: "quickslot-slots",
  NAME: "quickslot-name",
  TIMEZONE: "quickslot-timezone",
  TEMPLATE: "quickslot-template",
} as const;