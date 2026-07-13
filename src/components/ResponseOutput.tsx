"use client";

import { useState } from "react";
import { Copy, Check, Briefcase } from "lucide-react";

interface ResponseOutputProps {
  generatedText: string;
}

export function ResponseOutput({ generatedText }: ResponseOutputProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: select text for manual copy
      const el = document.getElementById("response-output");
      if (el) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
    }
  };

  return (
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
      <pre
        id="response-output"
        className="p-4 text-sm text-slate-700 whitespace-pre-wrap leading-relaxed font-mono bg-white"
      >
        {generatedText}
      </pre>
    </div>
  );
}