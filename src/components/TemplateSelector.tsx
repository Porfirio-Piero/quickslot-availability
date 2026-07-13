"use client";

import { Mail, MessageSquare, MessageCircle, Clock } from "lucide-react";
import type { TemplateType } from "@/lib/types";
import { TEMPLATES } from "@/lib/constants";

const ICON_MAP = {
  Mail: Mail,
  MessageSquare: MessageSquare,
  MessageCircle: MessageCircle,
  Clock: Clock,
};

interface TemplateSelectorProps {
  selected: TemplateType;
  onSelect: (t: TemplateType) => void;
}

export function TemplateSelector({ selected, onSelect }: TemplateSelectorProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
      {TEMPLATES.map((tmpl) => {
        const IconComponent = ICON_MAP[tmpl.icon as keyof typeof ICON_MAP] || Clock;
        return (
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
              <IconComponent className="w-4 h-4" />
            </span>
            <span className="font-medium text-xs">{tmpl.label}</span>
          </button>
        );
      })}
    </div>
  );
}