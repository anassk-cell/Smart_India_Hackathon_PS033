# Smart Block Planner — Frontend Dashboard

**AI-Powered Automatic Block Planning to Maximize Asset Availability for Train Operations on Indian Railways (Hackathon Decision Support Prototype)**

A modern railway operations control-room dashboard designed for research, hackathons, and production integration with a Python / Flask optimization engine.

---

## 🚆 Project Structure

```
railway-block-planner/
├── index.html               # Main dashboard UI
├── css/
│   ├── main.css             # Navy theme variables, typography, and base layout
│   ├── components.css       # Glass cards, railway schematic, timeline, tables & modals
│   └── responsive.css       # Mobile & tablet responsiveness
├── js/
│   ├── config.js            # API base URL & endpoint settings
│   ├── mock-data.js         # Explicitly labeled synthetic test scenarios for offline demo
│   ├── api.js               # Clean async fetch client for POST /plan
│   └── app.js               # UI controller, state machine, gantt & table rendering
└── README.md
```

---

## ⚖️ Technical Honesty & Data Source Transparency

- **Decision-Support Prototype**: This tool is an algorithmic block-planning prototype and does **not** claim live integration with Indian Railways production systems (e.g. CRIS, FOIS, COA).
- **Data Source Labeling**:
  - When connected to a live Flask backend, outputs are badged as `✓ SOURCE: FLASK BACKEND SOLVER`.
  - When demonstrating offline, outputs are explicitly badged as `⚡ DEMO MODE: SYNTHETIC TEST FIXTURE`.
- **Corridor Visualization**: Schematics and timelines represent illustrative section models rather than live tracking telemetry.

---

## ⚡ How to Run the Frontend

You can open `index.html` directly in any modern browser, or serve it using Python's built-in HTTP server:

```powershell
cd C:\Users\ANAS\.gemini\antigravity\scratch\railway-block-planner
python -m http.server 8080
```

Then visit [http://localhost:8080](http://localhost:8080) in your browser.

---

## 🔌 Connecting to Your Flask Backend

The frontend is configured to call `POST http://localhost:5000/plan` by default.

### Expected Request Payload Format (`POST /plan`)

```json
{
  "zone": "NR",
  "division": "DLI",
  "corridor": "New Delhi - Kanpur Central (HDN-1)",
  "sectionId": "SEC-NDLS-ALJN-04",
  "trackLine": "UP_MAIN",
  "blockType": "TRACK_TAMPING",
  "assetType": "BCM_CSM_COMBO",
  "durationHours": 3.5,
  "timeWindowPreference": "NIGHT_WINDOW",
  "earliestStartTime": "23:30",
  "latestEndTime": "05:00",
  "trainDensity": "VERY_HIGH",
  "priorityTrainBufferMins": 25,
  "allowLoopDiversion": true,
  "requiresOHEIsolation": true,
  "submittedAt": "2026-08-31T22:20:00.000Z"
}
```

### Expected Response Payload Format

```json
{
  "planId": "IR-PLAN-2026-0891-NR",
  "status": "OPTIMIZED_FEASIBLE",
  "sectionSummary": {
    "corridor": "New Delhi - Kanpur Central (Model Section)",
    "sectionId": "SEC-NDLS-ALJN-04",
    "trackLine": "Up Main Line (Ch: 124/10 to 128/15)",
    "totalTrackOccupancyHrs": 3.5,
    "scheduledStart": "01:15 Hrs",
    "scheduledEnd": "04:45 Hrs",
    "throughputImpactScore": "0.08 (Minimal delay impact)",
    "trackAvailabilityPostPlan": "85.4%"
  },
  "recommendedBlocks": [
    {
      "blockId": "BLK-01-TAMP",
      "category": "Track Maintenance (Ballast Cleaning & Tamping)",
      "track": "Up Main (Km 124-128)",
      "timeSlot": "01:15 - 04:45 (210 mins)",
      "powerStatus": "OHE Power Block (25kV Isolated)",
      "trafficStatus": "Traffic Block Imposed",
      "speedRestriction": "Caution Order: 45 km/h for 24 hrs post-work",
      "status": "APPROVED_PRIMARY"
    }
  ],
  "plannedAssets": [
    {
      "assetId": "MCH-CSM-955",
      "name": "High-Speed Continuous Tamping Machine (CSM-955)",
      "type": "Heavy Track Machine",
      "depot": "Ghaziabad (GZB) Siding (Model)",
      "status": "ALLOCATED & READY",
      "movementWindow": "00:45 Hrs Dispatch Window"
    }
  ],
  "conflictsAndResolutions": [
    {
      "id": "CONF-01",
      "severity": "RESOLVED",
      "type": "Priority Train Headway Protection",
      "description": "Downstream priority train pass-through at 06:10. Block terminates at 04:45 with 85-minute safety buffer.",
      "actionTaken": "Slot scheduled from 01:15 to preserve timetable buffer without speed penalty."
    }
  ]
}
```

### Health Check Endpoint (Optional)
If your Flask backend implements `GET /health` returning `{ "status": "ok" }`, the frontend status pill in the top header will automatically glow green (`Flask Backend Online`).
