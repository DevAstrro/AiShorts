# ShortsAI — Offer Timer Short

A 30-second, 1080×1920 Remotion video explaining what it can mean when a countdown labelled “Offer ends in 04:59” resets after a page refresh.

## Render in GitHub Actions

1. Open the **Actions** tab.
2. Select **Render Shorts**.
3. Choose **Run workflow** (or push a commit to `main`).
4. When the run finishes, download the `offer-timer-short` artifact.

## Render locally

Requires Node.js 20+.

```bash
npm install
npm run start
npm run render
``

Output: `out/offer-timer.mp4`

## Video details

- 9:16 vertical format
- 1080 × 1920 pixels
- 30 FPS, 30 seconds
- Animated countdown, browser mockup, refresh interaction, reset reveal, and explanatory ending

The script deliberately avoids claiming that every resetting timer is fraudulent. A reset can suggest a browser-side countdown, but the actual offer deadline must be checked separately.
