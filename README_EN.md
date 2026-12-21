# FORMA — Personal Fitness Companion

Prototype v0.2 — bilingual, local-first personal PWA for iPhone.

## Included

- Persian / English interface with automatic RTL/LTR switching.
- Daily dashboard for weight, calories, protein, steps and workouts.
- Editable profile: age, height, weight, goal, training days, session length, experience, equipment, preferred training time, limitations and food preferences.
- Estimated energy calculation using Mifflin–St Jeor and a selected activity factor, only when required inputs are available.
- Starter 2–5 day training plan based on experience and equipment.
- Workout logging with sets, reps, load and RPE.
- 18-movement exercise library with two-phase illustrated guidance and bilingual coaching cues for each movement.
- Food logging with calories, protein, carbs and fat, a food database, and an editable example day scaled to the estimated calorie target.
- Daily behaviour and recovery journal: sleep, energy, stress, hunger, soreness, water, adherence and notes.
- Manual steps and experimental motion counting while the page is open and active.
- Body measurements and weight-trend chart.
- Personal context report for ChatGPT, plus saved coach notes.
- JSON backup and restore.
- Service Worker caching for offline app shell and exercise images.

## Privacy and public visibility

GitHub Pages on the free plan requires a public repository, and the published site is publicly reachable by anyone with its URL. This is not password protection. A noindex directive and robots.txt are included to discourage search indexing, but they do not restrict access.

There is no backend, account or cloud database. App data is stored in the browser storage for that installation (`localStorage`). It is not automatically sent to a server. When you copy a coach report into ChatGPT, only the text you choose to send leaves the device.

Export JSON backups regularly. Clearing browser data, removing the web app or changing the site origin can remove access to locally stored records.

## Known limitations in v0.2

- No always-on background pedometer. The experimental motion counter runs only while the page is open and active; manual daily steps are more reliable.
- No direct Apple Health or Apple Watch integration.
- No embedded AI API chat. FORMA builds a context report you can paste into ChatGPT, avoiding separate API usage fees.
- Scheduled reminders and cloud sync are not implemented.
- Exercise images are educational illustrations showing the broad start/end positions; they are not a substitute for video instruction or technique review by a qualified coach.
- The generated workout is an editable starting point and needs review against actual performance and recovery.

## Install on iPhone

Host the files on an HTTPS static host. Open the hosted URL in Safari, tap Share, choose Add to Home Screen, confirm the name FORMA, then launch it from the Home Screen.

Do not open `index.html` as a local `file://` URL. Service Workers and PWA features require a secure origin.

## Local development on Mac

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. For installation on an iPhone, use an HTTPS-hosted copy.


## v0.2 visual update
- Preserved the dark theme and the six-section navigation.
- Added paired photo-style movement and anatomy panels for nine core exercises.
- Remaining movements retain their current movement reference and now include a schematic target-muscle map; dedicated photo assets for these movements are a follow-up enhancement.
- Updated the service-worker cache to include the new visual assets for offline use.

## Visual asset note
Current paired visuals are AI-generated photorealistic references, not documentary photographs of real athletes. Before public release, replace them with genuinely photographed exercise media from a source with clear reuse rights and verify each movement. A seemingly free video set was excluded because its publisher says the footage provenance is unknown.

## Version 0.3 — Expanded exercise library and posture options

- The movement library now contains more than 70 movements across chest, back, shoulders, arms, legs, glutes, core and indoor cardio.
- Marked 20 accessory/corrective drills for pelvic control, trunk, neck and scapular/shoulder work; 14 are in the dedicated corrective group.
- Added filters for corrective drills, pelvis/low back, neck, and scapula/shoulder.
- Added Persian and English exercise search.
- Profile includes pelvic, scapular and neck movement priorities. After the profile symptom screen is explicitly cleared, the plan builder adds a small accessory block to selected sessions; automatic inclusion is withheld when symptoms are reported or the screen is incomplete.
- Added six paired photo/anatomy visuals for pelvic tilt, dead bug, glute bridge, hip-flexor stretch, chin tuck and wall slide.
- Corrective drills are not a diagnosis or a treatment for spinal structure. Stop and seek qualified guidance for radiating pain, numbness, tingling, weakness or dizziness.
