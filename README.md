# UniTech — University Events Portal

A modern, responsive web application where university students can discover academic and technology events across campus, built with **HTML5, CSS3, and Vanilla JavaScript**, validated with **GitHub Actions (CI)**, and deployed to **Microsoft Azure Static Web Apps (CD)**.

---

## Features

- **Modern Hero Banner**: High-contrast academic technology hero section with call-to-action and platform stats.
- **Illustrated Event Cards**: 10 realistic campus events across AI, Data Science, Cloud Computing, Hackathons, and Programming (including conferences, hands-on workshops, technology seminars, and university open days).
- **Real-Time Search**: Filter events instantly by title, topic, location, organizer, or keyword.
- **Category Filters**: One-click track filters (`All Events`, `AI`, `Data Science`, `Cloud Computing`, `Hackathons`, `Programming`).
- **Event Details Modal**: Displays full event information, speaker/organizer, skill level, topic tags, and a client-side **Save My Seat** bookmarking feature (`localStorage`).
- **Resilient Images**: Optimized high-resolution images with accessible `alt` descriptions and an automatic local SVG fallback (`assets/images/event-fallback.svg`).
- **Responsive Design**: Adapts smoothly across desktop (3 columns), tablet (2 columns), and mobile (1 column + hamburger menu).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Structure | HTML5 (semantic markup) |
| Styling | CSS3 (Flexbox, CSS Grid, Custom Properties, Responsive Media Queries) |
| Interactivity | Vanilla JavaScript (ES6+, DOM API, `localStorage`) |
| Version Control | Git & GitHub |
| CI/CD Automation | GitHub Actions |
| Cloud Hosting | Microsoft Azure Static Web Apps (Free Tier) |

---

## Architecture

```text
Local Machine (HTML5 / CSS3 / JS + Git)
        │
        ▼  git push
GitHub Repository (main branch)
        │
        ├──▶ GitHub Actions (CI): Validates required files, HTML links, CSS & JS syntax
        │
        └──▶ GitHub Actions (CD): Deploys automatically to Microsoft Azure
                │
                ▼
Microsoft Azure Static Web Apps (Public HTTPS Website)
```

---

## Project Structure

```text
university-events-portal/
├── index.html                        # Main HTML5 page
├── css/
│   └── style.css                     # Responsive modern stylesheet
├── js/
│   ├── events.js                     # Structured campus events dataset
│   └── main.js                       # Search, category filters, modal & mobile nav logic
├── assets/
│   └── images/
│       ├── event-fallback.svg        # Local SVG fallback image
│       └── favicon.svg               # Browser tab icon
├── .github/
│   └── workflows/
│       └── ci.yml                    # GitHub Actions CI validation workflow
├── .gitignore                        # Ignored local/OS files
└── README.md                         # Project documentation
```

---

## Run Locally

1. Clone the repository:
   ```powershell
   git clone https://github.com/FATI959/university-events-portal.git
   cd university-events-portal
   ```
2. Start a local static server (Python 3):
   ```powershell
   python -m http.server 8000
   ```
3. Open `http://localhost:8000` in your browser.

---

## Live Demo

- **Production URL (Azure Static Web Apps)**: *(To be added after Phase 6 deployment)*
