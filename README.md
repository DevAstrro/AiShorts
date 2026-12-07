# ShortsAI — Gallery Facts Short

45-second 9:16 Remotion explainer with a continuous gallery pan, seven frames, a vector guide character, animated infographic reveals, captions, generated male narration, and a subtle ambient synth bed.

## Render
GitHub Actions → Render Shorts → Run workflow. Download the `gallery-facts-short` artifact when complete.

Local render requires Node 20+, Python 3.11+, and network access for Edge TTS:
```bash
npm install
python -m pip install edge-tts
python scripts/generate_audio.py
npx remotion render src/index.ts GalleryFacts out/gallery-facts.mp4 --codec h264
```

## Fact caveats
- Olfactory bulb: one small post-mortem study found 40–50% more cells in female samples; this is not a universal 40% smell advantage.
- Heart rate: averages vary; one middle-aged cohort reported 76 bpm for women and 73 bpm for men.
- Fourth cone: possible tetrachromacy is uncommon and does not guarantee richer colour perception.
- Cold: average thermal sensation and skin-temperature differences exist, with substantial individual variation.
- Immunity: stronger immune responses can coexist with higher autoimmune-disease susceptibility.
- Lifespan: Our World in Data reports a 5.4-year global gap in 2021 (73.8 years women, 68.4 men).

These are population-level findings, not rules about every individual.
