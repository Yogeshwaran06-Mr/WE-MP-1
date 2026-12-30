# NexHack 2026 — Technical Symposium & Hackathon Portal

A responsive, zero-dependency static web application for the **NexHack 2026** college technical symposium and hackathon. Built with semantic HTML5, modern CSS3, and Vanilla ES6+ JavaScript.

## Features

- **Hero & Live Countdown** — Real-time countdown timer (`setInterval`) targeting `2027-01-15T09:00:00+05:30` (IST), event highlights, and primary CTAs.
- **Event & Workshop Explorer** — 8 events across 4 tracks (`Hackathon`, `CTF / Security`, `Web Dev`, `AI & Cloud`) with category filtering and persistent bookmarking via a Saved Events dialog.
- **2-Day Schedule** — Accessible WAI-ARIA tabbed timeline (`Day 1` / `Day 2`) with keyboard navigation.
- **Live CTF & Hackathon Scoreboard** — Team standings table with search, track filter, and sorting.
- **Team Registration** — Client-side form with regular expression validation, inline error feedback, confirmation dialog, and saved registration list.
- **Dark / Light Theme Toggle** — Pre-paint initialization script to prevent theme flash on load, respecting `prefers-color-scheme` and persisting user preference.
- **Accessibility & Responsive Layout** — Skip link, semantic landmarks, ARIA attributes, live announcements, and mobile hamburger navigation.

## Project Structure

```text
WE-MP-1/
├── index.html   # Semantic markup, pre-paint theme script, dialogs & layout
├── style.css    # Pure CSS3 styling, dark/light themes & responsive design
├── script.js    # Event data, countdown, filters, tabs, validation & storage
└── README.md
```

## Getting Started

No build step or package installation is required.

### Option 1: Open directly
Open `index.html` in any modern web browser.

### Option 2: Run with a local static server
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

## Browser Storage (`localStorage`)

All interactive state stays client-side in your browser:

| Key | Purpose |
| --- | --- |
| `nexhack-theme` | Saved color theme (`dark` or `light`) |
| `nexhack-saved-events` | Bookmarked event IDs |
| `nexhack-registrations` | Submitted demo team registrations |

## Tech Stack

- **HTML5** — Semantic structure and native `<dialog>` elements
- **CSS3** — Custom properties, Grid/Flexbox layouts, dark & light themes
- **JavaScript (ES6+)** — DOM manipulation, event delegation, regex validation, and Web Storage API
