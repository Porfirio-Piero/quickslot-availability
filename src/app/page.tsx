"use client";

import { useState, useEffect } from "react";
import { Toaster, toast } from "sonner";
import {
  CalendarPlus,
  Trash2,
  Copy,
  Clock,
  Mail,
  MessageSquare,
  Briefcase,
  ChevronDown,
  ChevronUp,
  X,
  Plus,
  Check,
  Sparkles,
} from "lucide-react";

// ---------- Types ----------

interface TimeSlot {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  timezone: string;
}

type TemplateType = "email-formal" | "email-casual" | "slack" | "brief";

interface TemplateOption {
  id: TemplateType;
  label: string;
  icon: React.ReactNode;
  description: string;
}

// ---------- Constants ----------

const TIMEZONES = [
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

const TEMPLATES: TemplateOption[] = [
  {
    id: "email-formal",
    label: "Formal Email",
    icon: <Mail className="w-4 h-4" />,
    description: "Professional email with greetings and sign-off",
  },
  {
    id: "email-casual",
    label: "Casual Email",
    icon: <MessageSquare className="w-4 h-4" />,
    description: "Friendly email, less formal tone",
  },
  {
    id: "slack",
    label: "Slack/Chat",
    icon: <MessageSquare className="w-4 h-4" />,
    description: "Quick message for chat apps",
  },
  {
    id: "brief",
    label: "Just the Times",
    icon: <Clock className="w-4 h-4" />,
    description: "Clean list of available times only",
  },
];

const TIME_OPTIONS: string[] = [];
for (let h = 6; h <= 22; h++) {
  for (let m = 0; m < 60; m += 30) {
    const hour12 = h > 12 ? h - 12 : h === 0 ? 12 : h;
    const ampm = h >= 12 ? "PM" : "AM";
    const timeStr = `${hour12}:${m.toString().padStart(2, "0")} ${ampm}`;
    TIME_OPTIONS.push(timeStr);
  }
}

// ---------- Utility ----------

function generateId(): string {
  return Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T12:00:00");
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

function formatTimezoneShort(tz: string): string {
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

// ---------- Generate Response ----------

function generateResponse(
  slots: TimeSlot[],
  template: TemplateType,
  name: string
): string {
  if (slots.length === 0) return "No availability added yet.";

  // Group slots by date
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
      const daySlots = grouped[date]
        .sort((a, b) => {
          const aIdx = TIME_OPTIONS.indexOf(a.startTime);
          const bIdx = TIME_OPTIONS.indexOf(b.startTime);
          return aIdx - bIdx;
        })
        .map((s) => `${s.startTime} – ${s.endTime}`)
        .join(", ");
      return `  ${formatDate(date)}: ${dayLines}`;
    })
    .join("\n");

  const briefLines = sortedDates
    .map((date) => {
      const daySlots = grouped[date]
        .sort((a, b) => {
          const aIdx = TIME_OPTIONS.indexOf(a.startTime);
          const bIdx = TIME_OPTIONS.indexOf(b.startTime);
          return aIdx - bIdx;
        })
        .map((s) => `${s.startTime} – ${s.endTime}`)
        .join(", ");
      return `${formatDate(date)}: ${daySlots}`;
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

// ---------- Slot Input Component ----------

function SlotInput({
  onAdd,
  defaultTimezone,
}: {
  onAdd: (slot: TimeSlot) => void;
  defaultTimezone: string;
}) {
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("9:00 AM");
  const [endTime, setEndTime] = useState("10:00 AM");
  const [timezone, setTimezone] = useState(defaultTimezone);

  const handleSubmit = () => {
    if (!date) {
      toast.error("Please select a date");
      return;
    }
    onAdd({
      id: generateId(),
      date,
      startTime,
      endTime,
      timezone,
    });
    toast.success("Slot added!");
    // Don't reset date so user can add multiple slots for same day
    setStartTime(endTime); // Chain to next slot
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-2 mb-3">
        <CalendarPlus className="w-5 h-5 text-blue-600" />
        <h3 className="font-semibold text-slate-800">Add Availability</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Date */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          />
        </div>

        {/* Start Time */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">
            From
          </label>
          <select
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            {TIME_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* End Time */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">
            To
          </label>
          <select
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            {TIME_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* Timezone */}
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">
            Timezone
          </label>
          <select
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            {TIMEZONES.map((tz) => (
              <option key={tz} value={tz}>
                {formatTimezoneShort(tz)} — {tz}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={handleSubmit}
        className="mt-3 w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2 text-sm shadow-sm hover:shadow-md"
      >
        <Plus className="w-4 h-4" />
        Add Slot
      </button>
    </div>
  );
}

// ---------- Slot Card Component ----------

function SlotCard({
  slot,
  onRemove,
}: {
  slot: TimeSlot;
  onRemove: (id: string) => void;
}) {
  return (
    <div className="group flex items-center gap-3 bg-white rounded-lg border border-slate-200 px-4 py-3 shadow-sm hover:shadow-md hover:border-blue-200 transition-all">
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
        <span className="font-medium text-slate-800 text-sm">
          {formatDate(slot.date)}
        </span>
        <span className="text-slate-600 text-sm">
          {slot.startTime} – {slot.endTime}
        </span>
        <span className="text-slate-400 text-xs">
          {formatTimezoneShort(slot.timezone)}
        </span>
      </div>
      <button
        onClick={() => onRemove(slot.id)}
        className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
        title="Remove slot"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

// ---------- Template Selector Component ----------

function TemplateSelector({
  selected,
  onSelect,
}: {
  selected: TemplateType;
  onSelect: (t: TemplateType) => void;
}) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
      {TEMPLATES.map((tmpl) => (
        <button
          key={tmpl.id}
          onClick={() => onSelect(tmpl.id)}
          className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all text-sm ${
            selected === tmpl.id
              ? "border-blue-500 bg-blue-50 text-blue-700 shadow-md"
              : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
          }`}
        >
          <span
            className={`${
              selected === tmpl.id ? "text-blue-600" : "text-slate-400"
            }`}
          >
            {tmpl.icon}
          </span>
          <span className="font-medium text-xs">{tmpl.label}</span>
        </button>
      ))}
    </div>
  );
}

// ---------- Main Page ----------

export default function QuickSlotPage() {
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [template, setTemplate] = useState<TemplateType>("email-formal");
  const [name, setName] = useState("");
  const [copied, setCopied] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("quickslot-slots");
      if (saved) setSlots(JSON.parse(saved));
      const savedName = localStorage.getItem("quickslot-name");
      if (savedName) setName(savedName);
      const savedTz = localStorage.getItem("quickslot-timezone");
      if (savedTz) setDefaultTimezone(savedTz);
    } catch {}
  }, []);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("quickslot-slots", JSON.stringify(slots));
    } catch {}
  }, [slots]);

  useEffect(() => {
    try {
      localStorage.setItem("quickslot-name", name);
    } catch {}
  }, [name]);

  const [defaultTimezone, setDefaultTimezone] = useState("America/New_York");
  const defaultTimezoneRef = defaultTimezone;

  const addSlot = (slot: TimeSlot) => {
    setSlots((prev) => [...prev, slot]);
  };

  const removeSlot = (id: string) => {
    setSlots((prev) => prev.filter((s) => s.id !== id));
    toast("Slot removed");
  };

  const clearAll = () => {
    if (slots.length === 0) return;
    setSlots([]);
    toast("All slots cleared");
  };

  const copyToClipboard = async () => {
    const response = generateResponse(slots, template, name);
    try {
      await navigator.clipboard.writeText(response);
      setCopied(true);
      toast.success("Copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy — try selecting and copying manually");
    }
  };

  const generatedText = generateResponse(slots, template, name);

  // Group slots by date for display
  const groupedSlots: Record<string, TimeSlot[]> = {};
  for (const slot of slots) {
    if (!groupedSlots[slot.date]) groupedSlots[slot.date] = [];
    groupedSlots[slot.date].push(slot);
  }
  const sortedDates = Object.keys(groupedSlots).sort();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
              <CalendarPlus className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                QuickSlot
              </h1>
              <p className="text-xs text-slate-500">
                Meeting Availability Generator
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            title="Settings"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        {/* Settings Panel */}
        {showSettings && (
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-slate-800 text-sm">
                Settings
              </h3>
              <button
                onClick={() => setShowSettings(false)}
                className="p-1 rounded hover:bg-slate-100"
              >
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">
                  Your Name (for email sign-off)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Chen"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">
                  Default Timezone
                </label>
                <select
                  value={defaultTimezone}
                  onChange={(e) => {
                    setDefaultTimezone(e.target.value);
                    try {
                      localStorage.setItem("quickslot-timezone", e.target.value);
                    } catch {}
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {TIMEZONES.map((tz) => (
                    <option key={tz} value={tz}>
                      {formatTimezoneShort(tz)} — {tz}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Slot Input */}
        <SlotInput onAdd={addSlot} defaultTimezone={defaultTimezone} />

        {/* Current Slots */}
        {slots.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                Your Availability
                <span className="text-sm font-normal text-slate-500">
                  ({slots.length} slot{slots.length !== 1 ? "s" : ""})
                </span>
              </h2>
              <button
                onClick={clearAll}
                className="text-xs text-red-500 hover:text-red-700 font-medium px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear All
              </button>
            </div>

            {/* Slots grouped by date */}
            {sortedDates.map((date) => (
              <div key={date}>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">
                  {formatDate(date)}
                </div>
                <div className="space-y-1.5">
                  {groupedSlots[date]
                    .sort((a, b) => {
                      const aIdx = TIME_OPTIONS.indexOf(a.startTime);
                      const bIdx = TIME_OPTIONS.indexOf(b.startTime);
                      return aIdx - bIdx;
                    })
                    .map((slot) => (
                      <SlotCard
                        key={slot.id}
                        slot={slot}
                        onRemove={removeSlot}
                      />
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {slots.length === 0 && (
          <div className="text-center py-12">
            <CalendarPlus className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 text-sm">
              Add your available times above to generate a response
            </p>
            <p className="text-slate-400 text-xs mt-1">
              Your slots will appear here as you add them
            </p>
          </div>
        )}

        {/* Template Selector + Output */}
        {slots.length > 0 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-800 mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                Choose Format
              </h2>
              <TemplateSelector selected={template} onSelect={setTemplate} />
            </div>

            {/* Generated Output */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/80">
                <h3 className="font-semibold text-slate-700 text-sm flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-blue-600" />
                  Generated Response
                </h3>
                <button
                  onClick={copyToClipboard}
                  className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all ${
                    copied
                      ? "bg-green-100 text-green-700 border border-green-200"
                      : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow-md"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy to Clipboard
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 text-sm text-slate-700 whitespace-pre-wrap leading-relaxed font-mono bg-white">
                {generatedText}
              </pre>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white rounded-xl border border-slate-200 p-3 text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {slots.length}
                </div>
                <div className="text-xs text-slate-500">Time Slots</div>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-3 text-center">
                <div className="text-2xl font-bold text-indigo-600">
                  {sortedDates.length}
                </div>
                <div className="text-xs text-slate-500">Days Available</div>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-3 text-center">
                <div className="text-2xl font-bold text-violet-600">
                  {formatTimezoneShort(slots[0]?.timezone || "UTC")}
                </div>
                <div className="text-xs text-slate-500">Timezone</div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white/60 mt-12">
        <div className="max-w-5xl mx-auto px-4 py-4 text-center text-xs text-slate-400">
          QuickSlot — Your availability, instantly formatted. No sign-up required. Data stays in your browser.
        </div>
      </footer>
    </div>
  );
}