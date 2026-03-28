# Fight Score Live (iOS + Android)

A React Native + Expo app inspired by ScoreBox where fans can score boxing or MMA fights in real time.

## What this app does

- Lets users set a fight title and pick **Boxing** (12 rounds) or **MMA** (5 rounds).
- Allows round-by-round fan scoring for red/blue corners.
- Calculates a live running total for the fan's scorecard.
- Simulates a live fan feed so users can compare their score with the crowd.
- Works on both **Android** and **iOS** through Expo.

## Run locally

```bash
npm install
npm run start
```

Then press:

- `a` for Android emulator/device
- `i` for iOS simulator (macOS)

## Production notes

For a full production release, wire these pieces next:

1. Authentication (anonymous + account-based).
2. Real-time backend (Supabase Realtime, Firebase, or WebSocket service).
3. Official event/fight schedule ingestion.
4. Moderation and anti-spam for score submissions.
5. Regionalized judging presets and rulesets.
