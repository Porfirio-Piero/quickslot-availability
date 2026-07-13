"use client";

import { useState } from "react";
import { Download, Upload } from "lucide-react";
import { toast } from "sonner";
import type { TimeSlot } from "@/lib/types";
import { exportSlotsAsJSON, importSlotsFromJSON } from "@/lib/helpers";

interface DataIOProps {
  slots: TimeSlot[];
  name: string;
  onImport: (slots: TimeSlot[], name: string) => void;
}

export function DataIO({ slots, name, onImport }: DataIOProps) {
  const [showImport, setShowImport] = useState(false);
  const [importText, setImportText] = useState("");

  const handleExport = () => {
    const json = exportSlotsAsJSON(slots, name);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `quickslot-export-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Slots exported!");
  };

  const handleImport = () => {
    const result = importSlotsFromJSON(importText);
    if (result) {
      onImport(result.slots, result.name);
      toast.success(`Imported ${result.slots.length} slots!`);
      setShowImport(false);
      setImportText("");
    } else {
      toast.error("Invalid JSON format. Make sure you're pasting a QuickSlot export.");
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      setImportText(text);
    };
    reader.readAsText(file);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <button
          onClick={handleExport}
          disabled={slots.length === 0}
          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Download className="w-4 h-4" />
          Export JSON
        </button>
        <button
          onClick={() => setShowImport(!showImport)}
          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors"
        >
          <Upload className="w-4 h-4" />
          Import JSON
        </button>
      </div>

      {showImport && (
        <div className="mt-4 space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">
              Upload a file or paste JSON
            </label>
            <input
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder='Paste QuickSlot JSON here...'
            rows={4}
            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
          />
          <div className="flex gap-2">
            <button
              onClick={handleImport}
              disabled={!importText.trim()}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Import Slots
            </button>
            <button
              onClick={() => { setShowImport(false); setImportText(""); }}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}