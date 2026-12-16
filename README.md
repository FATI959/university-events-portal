# UniTech — University Events Portal

A modern, responsive web application where university students can discover academic and technology events across campus, built with **HTML5, CSS3, and Vanilla JavaScript**, validated with **GitHub Actions (CI)**, and deployed to **AWS Amplify Hosting (CD)**.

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
| CI Automation | GitHub Actions |
| CD / Cloud Hosting | AWS Amplify Hosting (GitHub integration) |

---

## Architecture

```text
Local Machine (HTML5 / CSS3 / JS + Git)
        │
        ▼  git push
GitHub Repository (main branch)
        │
        ├──▶ GitHub Actions (CI): Validates required files, HTML links,
        │    CSS & JS syntax, and event data
        │
        └──▶ AWS Amplify Hosting: publishes the static website
                 │
                 ▼
        Public HTTPS Website
        (main.d32vfpezvbnlrn.amplifyapp.com)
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

- **Production URL (AWS Amplify Hosting)**: *https://main.d32vfpezvbnlrn.amplifyapp.com/*


---

## How the Application Works

The portal separates **data** from **logic**, which keeps the code easy to
maintain and makes adding a new event a one-file change:

1. **Data** — `js/events.js` stores every campus event as a structured
   object (title, category, date, location, organizer, level, seats, image,
   and descriptions) in the `UNIVERSITY_EVENTS` array.
2. **Rendering** — when the page loads, `js/main.js` reads that array and
   generates one event card per event inside the events grid of `index.html`.
3. **Search & filters** — typing in the search bar or clicking a category
   button re-filters the array in real time (matching title, topic,
   location, organizer, and keywords) and re-renders only the matching
   cards, with a live results counter and an empty state when nothing matches.
4. **Event details** — clicking **View Details** opens a modal populated
   from the selected event object, including its topic tags.
5. **Save My Seat** — saving an event stores its ID in the browser's
   `localStorage`, so the student's selection is remembered on their next
   visit without needing an account or a backend server.

Because the whole application is only static (HTML5, CSS3, and Vanilla
JavaScript), it is hosted on AWS Amplify Hosting, a managed cloud static-hosting
service, while GitHub Actions automatically validates every change
pushed to the repository (CI).
