import type { TimeSlot, TemplateType } from "./types";
import { TIME_OPTIONS } from "./constants";

export function generateId(): string {
  return Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00");
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export function formatTimezoneShort(tz: string): string {
  const map: Record<string, string> = {
    "America/New_York": "EST/EDT",
    "America/Chicago": "CST/CDT",
    "America/Denver": "MST/MDT",
    "America/Los_Angeles": "PST/PDT",
    "America/Phoenix": "MST",
    "Pacific/Honolulu": "HST",
    "Europe/London": "GMT/BST",
    "Europe/Paris": "CET/CEST",
    "Europe/Berlin": "CET/CEST",
    "Asia/Tokyo": "JST",
    "Asia/Shanghai": "CST",
    "Asia/Kolkata": "IST",
    "Australia/Sydney": "AEST/AEDT",
    UTC: "UTC",
  };
  return map[tz] || tz;
}

export function generateResponse(
  slots: TimeSlot[],
  template: TemplateType,
  name: string
): string {
  if (slots.length === 0) return "No availability added yet.";

  const grouped: Record<string, TimeSlot[]> = {};
  for (const slot of slots) {
    if (!grouped[slot.date]) grouped[slot.date] = [];
    grouped[slot.date].push(slot);
  }

  const tzLabel = slots[0]
    ? ` (${formatTimezoneShort(slots[0].timezone)})`
    : "";
  const sortedDates = Object.keys(grouped).sort();

  const timeLines = sortedDates
    .map((date) => {
      const line = grouped[date]
        .sort((a, b) => {
          const aIdx = TIME_OPTIONS.indexOf(a.startTime);
          const bIdx = TIME_OPTIONS.indexOf(b.startTime);
          return aIdx - bIdx;
        })
        .map((s) => `${s.startTime} – ${s.endTime}`)
        .join(", ");
      return `  ${formatDate(date)}: ${line}`;
    })
    .join("\n");

  const briefLines = sortedDates
    .map((date) => {
      const line = grouped[date]
        .sort((a, b) => {
          const aIdx = TIME_OPTIONS.indexOf(a.startTime);
          const bIdx = TIME_OPTIONS.indexOf(b.startTime);
          return aIdx - bIdx;
        })
        .map((s) => `${s.startTime} – ${s.endTime}`)
        .join(", ");
      return `${formatDate(date)}: ${line}`;
    })
    .join("\n");

  switch (template) {
    case "email-formal":
      return `Hi,

I have the following availability${tzLabel}:

${timeLines}

Please let me know which time works best for you, and I'll send a calendar invite.

Best regards${name ? ",\n" + name : ""}`;

    case "email-casual":
      return `Hey!

Here are some times I'm free${tzLabel}:

${timeLines}

Let me know what works for you${name ? " — " + name : ""}!`;

    case "slack":
      return `📅 My availability${tzLabel}:

${timeLines}

Let me know what works!`;

    case "brief":
      return `${briefLines}${tzLabel}`;

    default:
      return briefLines;
  }
}

export function groupSlotsByDate(slots: TimeSlot[]): Record<string, TimeSlot[]> {
  const grouped: Record<string, TimeSlot[]> = {};
  for (const slot of slots) {
    if (!grouped[slot.date]) grouped[slot.date] = [];
    grouped[slot.date].push(slot);
  }
  return grouped;
}

export function sortSlotsByTime(slots: TimeSlot[]): TimeSlot[] {
  return [...slots].sort((a, b) => {
    const aIdx = TIME_OPTIONS.indexOf(a.startTime);
    const bIdx = TIME_OPTIONS.indexOf(b.startTime);
    return aIdx - bIdx;
  });
}

export function exportSlotsAsJSON(slots: TimeSlot[], name: string): string {
  return JSON.stringify({ name, slots, exportedAt: new Date().toISOString() }, null, 2);
}

export function importSlotsFromJSON(json: string): { slots: TimeSlot[]; name: string } | null {
  try {
    const data = JSON.parse(json);
    if (data.slots && Array.isArray(data.slots)) {
      return { slots: data.slots, name: data.name || "" };
    }
    return null;
  } catch {
    return null;
  }
}