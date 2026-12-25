# FORMA — Personal Fitness Companion

Development version 0.98 — adaptive progression review, improved backup integrity and evidence ledger.

## Included

- Persian / English interface with automatic RTL/LTR switching.
- Daily dashboard for weight, calories, protein, steps and workouts.
- Editable profile: age, height, weight, goal, training days, session length, experience, equipment, preferred training time, limitations and food preferences.
- Estimated energy calculation using Mifflin–St Jeor and a selected activity factor, only when required inputs are available.
- Starter 2–5 day training plan based on experience and equipment.
- Workout logging with sets, reps, load, RPE and RIR, plus pause/resume with paused time excluded from session duration.
- Estimated 1RM using the Epley formula for logged sets of 1–10 reps; clearly labelled as an estimate.
- 153 unique movements across resistance training, indoor cardio and mobility, with level, equipment, target muscles and bilingual technique cues.
- Unified movement-library UI with muscle, level, equipment and movement-group filters, search and saved favourites.
- Image audit: 153 catalogue records currently reference only 20 distinct image files. These are not 153 unique exercise-specific images; see `CATALOG_AUDIT_v0.98_FA.md`.
- Food logging with calories, protein, carbs and fat, a food database, and an editable example day scaled to the estimated calorie target.
- Daily behaviour and recovery journal: sleep, energy, stress, hunger, soreness, water, adherence and notes.
- Manual steps and experimental motion counting while the page is open and active.
- Body measurements and weight-trend chart.
- Personal context report for ChatGPT, plus saved coach notes.
- JSON backup and restore.
- Service Worker caching for offline app shell and exercise images.


## v0.98 changes

- Added a conservative three-exposure progression review using estimated Epley 1RM; it flags a possible plateau but never changes the plan automatically.
- Corrected recovery assessment to use check-ins from the actual last seven days.
- Added schema 4 JSON backups with SHA-256 checks for accidental corruption; this is not an authenticity signature against deliberate tampering. Schema 3 backups remain importable.
- Bumped the Service Worker cache to `forma-shell-v18`.
- Added a reviewed evidence ledger and an explicit exercise-catalogue audit.

## v0.97 changes

- Fixed target-muscle filtering to match Persian and English muscle terms, including quadriceps, hamstrings, calves, biceps, triceps, forearms, lats, upper back and abs.
- Added fallback region inference for legacy exercise records without explicit region metadata.
- Expanded catalogue search to include stored region and corrective-focus tags.
- Preserved combined filters, result counts, sorting, favourites and the existing local data schema.
- Bumped the Service Worker cache to `forma-shell-v17`; retained `forma-private-v1`.
- Corrected the v0.96 changelog's conflicting movement-count note: the baseline catalogue contains 153 unique movements.

### v0.97 validation

The included Node test checks JavaScript syntax, 153 unique exercise IDs, required bilingual exercise fields, referenced image files, Service Worker precache coverage and bilingual target-muscle filter coverage. Real-device Safari/iPhone, PWA installation/update, accessibility and user-data restore checks remain manual release checks and are not represented as passed.

## Privacy and public visibility

GitHub Pages on the free plan requires a public repository, and the published site is publicly reachable by anyone with its URL. This is not password protection. A noindex directive and robots.txt are included to discourage search indexing, but they do not restrict access.

There is no backend, account or cloud database. App data is stored in the browser storage for that installation (`localStorage`). It is not automatically sent to a server. When you copy a coach report into ChatGPT, only the text you choose to send leaves the device.

Export JSON backups regularly. Clearing browser data, removing the web app or changing the site origin can remove access to locally stored records.

## v0.96 baseline changes

- Expanded the catalogue from 124 to 153 unique movements with 29 new bilingual entries covering presses, pulls, isolation work, core and indoor conditioning.

- Added a dedicated target-muscle filter for chest, back, shoulders, arms/forearms, legs, glutes and core; it combines with level, equipment and movement-group filters.
- Added alphabetical, beginner-first and advanced-first sorting.
- Added one-action reset for search and filters.
- Added live search-result count and clearer empty states.
- Expanded search across Persian/English names, muscles, equipment and movement patterns.
- Preserved the local data key and bumped the offline shell cache to v16.

## Known limitations in v0.98

- No always-on background pedometer. The experimental motion counter runs only while the page is open and active; manual daily steps are more reliable.
- No direct Apple Health or Apple Watch integration.
- No embedded AI API chat. FORMA builds a context report you can paste into ChatGPT, avoiding separate API usage fees.
- Scheduled reminders and cloud sync are not implemented.
- The image system is visually consistent, but not every one of the 153 movements has a unique exercise-specific image or video. Some use a movement-pattern reference. These illustrations are educational aids, not a substitute for technique review by a qualified coach.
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


## v0.96 engineering notes

- The previous local storage key `forma-private-v1` is preserved. Export a JSON backup before replacing an older deployment.
- Service Worker cache is `forma-shell-v15`.
- Static checks: JavaScript syntax, 124 unique movement IDs, required bilingual fields, supported equipment/level values, image references and Service Worker asset paths.
- Manual iPhone Safari / desktop Chrome end-to-end testing is still required before public release.


## v0.98 release status

This is a development build, not a public release or v1.0. The catalogue still has 153 records, only 20 distinct referenced images, and does not meet the 300 fully validated movement acceptance gate. Real iPhone testing, accessibility testing, user testing/SUS and qualified human review remain outstanding.
