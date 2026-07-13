"use client";

import { X } from "lucide-react";
import type { TimeSlot } from "@/lib/types";
import { formatDate, formatTimezoneShort } from "@/lib/helpers";

interface SlotCardProps {
  slot: TimeSlot;
  onRemove: (id: string) => void;
}

export function SlotCard({ slot, onRemove }: SlotCardProps) {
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