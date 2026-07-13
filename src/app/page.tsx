"use client";

import { useState, useEffect } from "react";
import { Toaster, toast } from "sonner";
import {
  CalendarPlus,
  Trash2,
  Clock,
  Sparkles,
  X,
} from "lucide-react";
import type { TimeSlot, TemplateType } from "@/lib/types";
import { STORAGE_KEYS } from "@/lib/constants";
import {
  generateResponse,
  formatDate,
  formatTimezoneShort,
  groupSlotsByDate,
  sortSlotsByTime,
} from "@/lib/helpers";
import { SlotInput } from "@/components/SlotInput";
import { SlotCard } from "@/components/SlotCard";
import { TemplateSelector } from "@/components/TemplateSelector";
import { ResponseOutput } from "@/components/ResponseOutput";
import { DataIO } from "@/components/DataIO";

export default function QuickSlotPage() {
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [template, setTemplate] = useState<TemplateType>("email-formal");
  const [name, setName] = useState("");
  const [defaultTimezone, setDefaultTimezone] = useState("America/New_York");
  const [showSettings, setShowSettings] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Load from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SLOTS);
      if (saved) setSlots(JSON.parse(saved));
      const savedName = localStorage.getItem(STORAGE_KEYS.NAME);
      if (savedName) setName(savedName);
      const savedTz = localStorage.getItem(STORAGE_KEYS.TIMEZONE);
      if (savedTz) setDefaultTimezone(savedTz);
      const savedTemplate = localStorage.getItem(STORAGE_KEYS.TEMPLATE);
      if (savedTemplate) setTemplate(savedTemplate as TemplateType);
    } catch {}
    setLoaded(true);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEYS.SLOTS, JSON.stringify(slots));
    } catch {}
  }, [slots, loaded]);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEYS.NAME, name);
    } catch {}
  }, [name, loaded]);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEYS.TIMEZONE, defaultTimezone);
    } catch {}
  }, [defaultTimezone, loaded]);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEYS.TEMPLATE, template);
    } catch {}
  }, [template, loaded]);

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

  const handleImport = (importedSlots: TimeSlot[], importedName: string) => {
    setSlots(importedSlots);
    if (importedName) setName(importedName);
  };

  const generatedText = generateResponse(slots, template, name);

  const groupedSlots = groupSlotsByDate(slots);
  const sortedDates = Object.keys(groupedSlots).sort();

  if (!loaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="text-slate-400 text-sm">Loading...</div>
      </div>
    );
  }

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
                  onChange={(e) => setDefaultTimezone(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {["America/New_York","America/Chicago","America/Denver","America/Los_Angeles","America/Phoenix","Pacific/Honolulu","Europe/London","Europe/Paris","Europe/Berlin","Asia/Tokyo","Asia/Shanghai","Asia/Kolkata","Australia/Sydney","UTC"].map((tz) => (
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

            {sortedDates.map((date) => (
              <div key={date}>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">
                  {formatDate(date)}
                </div>
                <div className="space-y-1.5">
                  {sortSlotsByTime(groupedSlots[date]).map((slot) => (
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

            <ResponseOutput generatedText={generatedText} />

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

            {/* Import/Export */}
            <DataIO slots={slots} name={name} onImport={handleImport} />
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