# 🥜 SANCHALAN 2.0 — Interactive Virtual Tour & Simulation

An interactive, zero-dependency web simulation and 7-step guided tour demonstrating how **SANCHALAN** (hands-free browsing powered by head tracking, deterministic voice commands, and Chrome Built-in AI) works.

## Features Simulated

1. **Head Tracking & Virtual Webcam (Human.js)** — Smooth One-Euro-style cursor control with live Yaw/Pitch telemetry.
2. **Calibration Overlays (`Alt+H` / `Alt+M`)** — 5-point head range calibration and 2-step mouth-open threshold calibration.
3. **Dwell Clicks, Magnetic Snapping & Edge Zones** — 45px magnetic target snapping, adjustable dwell ring (300–1200ms), mouth-open clicks (800ms cooldown), 900ms mouth-hold voice arming, and colored edge auto-scroll / back-forward zones.
4. **Chrome Built-in AI Previews** — Simulated streaming Gemini Nano summaries for web articles (Summarizer API) and YouTube videos (XHR Caption Interception + Prompt API) with 30-minute caching.
5. **Deterministic Voice Commands** — Wake-word arming (`"Sanchalan"`), ASR-tolerant `"switch time"` aliases, ambiguous tab candidate disambiguation (`"choose 1"`), `"open whatsapp"`, multi-engine web search, and safe `"confirm close"` guardrails.
6. **Voice Typing (Dictation)** — Deterministic spoken punctuation (`"period"`, `"comma"`, `"question mark"`, `"new line"`) and wake-word-free `"stop dictation"`.
7. **Gaze-Based Two-Point Copy & Cut** — Pin `📍 Start`, track `👁️ End` with a 15-second countdown, normalize backward selection, block static-text cuts, and require explicit `"confirm cut"` in editable fields.

## Run Locally

Open `index.html` directly in any browser, or serve locally:

```bash
python -m http.server 8765
```

Then visit `http://localhost:8765`.
