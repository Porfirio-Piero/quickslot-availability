"use client";

import { useState } from "react";
import { CalendarPlus, Plus } from "lucide-react";
import { toast } from "sonner";
import type { TimeSlot } from "@/lib/types";
import { TIMEZONES, TIME_OPTIONS } from "@/lib/constants";
import { formatTimezoneShort, generateId } from "@/lib/helpers";

interface SlotInputProps {
  onAdd: (slot: TimeSlot) => void;
  defaultTimezone: string;
}

export function SlotInput({ onAdd, defaultTimezone }: SlotInputProps) {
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
    setStartTime(endTime); // Chain to next slot
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-2 mb-3">
        <CalendarPlus className="w-5 h-5 text-blue-600" />
        <h3 className="font-semibold text-slate-800">Add Availability</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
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