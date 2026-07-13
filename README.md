# QuickSlot — Meeting Availability Generator

**Problem ID:** PROB-003  
**Status:** ✅ Grade A Validated  
**Build:** Overnight Factory Phase 3 Developer

## What It Does

QuickSlot lets professionals quickly generate formatted availability lists for meeting requests. Add your time slots, pick a template, copy and paste into email or Slack.

### Features

- ✅ **Add/Remove Time Slots** — Date picker, time range, timezone selection
- ✅ **4 Response Templates** — Formal Email, Casual Email, Slack/Chat, Brief
- ✅ **One-Click Copy** — Copy formatted text directly to clipboard
- ✅ **Timezone Support** — 14 timezones with short abbreviations
- ✅ **Settings** — Default timezone, name for email sign-offs
- ✅ **localStorage Persistence** — Slots survive page refresh
- ✅ **JSON Export/Import** — Backup and restore your data
- ✅ **Responsive Design** — Works on desktop and mobile

## Tech Stack

- **Next.js 14** (App Router)
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Sonner** for toast notifications
- **No backend required** — everything runs in the browser

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build Validation

| Check | Result |
|-------|--------|
| Page not default template | ✅ PASS |
| File size > 2KB | ✅ PASS |
| Lines of code > 50 | ✅ PASS |
| Has UI elements | ✅ PASS |
| Has interactivity | ✅ PASS |
| Builds cleanly | ✅ PASS |
| Has custom components | ✅ PASS |

**Overall Grade: A**

## Architecture

```
src/
├── app/
│   ├── globals.css      # Tailwind + CSS variables
│   ├── layout.tsx        # Root layout with metadata
│   └── page.tsx          # Main page (orchestrator)
├── components/
│   ├── SlotInput.tsx      # Time slot entry form
│   ├── SlotCard.tsx       # Individual slot display
│   ├── TemplateSelector.tsx # Format picker
│   ├── ResponseOutput.tsx  # Generated text + copy button
│   └── DataIO.tsx         # Import/Export JSON
└── lib/
    ├── constants.ts       # Timezones, time options, templates
    ├── helpers.ts         # Format/response generation, import/export
    ├── types.ts           # TypeScript interfaces
    └── utils.ts           # Tailwind merge utility
```

## User Flow

1. Open QuickSlot
2. Enter available time slots manually
3. Choose a response format
4. Click "Copy to Clipboard"
5. Paste into email or Slack

## Out of Scope (Future)

- Calendar integration (Google/Outlook)
- Meeting scheduling
- Group features
- Custom branding
- Mobile app

---

Built by the Overnight Factory. 🤖