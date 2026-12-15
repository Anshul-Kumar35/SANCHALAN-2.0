# SANCHALAN 2.0 — OS-Wide Virtual Desktop Tour & Simulation

<p align="center">
  <img src="assets/sanchalan-logo.jpg" alt="Sanchalan Logo — Control, Connect, Empower" width="320">
</p>

An interactive, zero-dependency **Windows OS-Wide & Chrome** virtual tour demonstrating how **SANCHALAN 2.0** brings hands-free facial cursor control, real microphone voice commands, and Chrome Built-in AI across the entire desktop.

## What's Inside the Simulation

1. **System-Wide Wake Key (`"Sanchalan, let's begin"`)** — Starts on a virtual Windows desktop in Standby mode. Enable your **real browser microphone** (Web Speech API) right on the desktop screen and speak **`"Sanchalan, let's begin"`** (or use the simulate button) to activate SANCHALAN system-wide.
2. **Full Windows Desktop & App Control** — Facial head-tracking cursor, 45px magnetic snapping, dwell clicks, mouth clicks, and voice commands work across the entire desktop:
   - **File Explorer** (`Documents`, `Projects`, `Photos`, file previews, and hands-free `+ New Folder`)
   - **Windows Notepad** (system-wide dictation and clipboard paste outside Chrome)
   - **OS Accessibility Settings** (driver status & privacy telemetry)
   - **Google Chrome** (tabs, AI link previews, YouTube caption summaries, gaze copy/cut, dictation)
   - **Windows Taskbar & System Tray**
3. **Dark Mode & Light Mode** — Toggle seamlessly from the top header (or by voice: `"Sanchalan, dark mode"` / `"Sanchalan, light mode"`).
4. **Custom Duotone SVG Icon System** — Handcrafted vector icons throughout the desktop, apps, and control center.
5. **Chrome Built-in AI Previews & Gaze Selection** — Simulated streaming Gemini Nano summaries (Summarizer API + YouTube XHR Captions / Prompt API), 5-point head calibration (`Alt+H`), mouth calibration (`Alt+M`), and two-point gaze Copy/Cut with explicit `"confirm cut"` protection.

## Run Locally

Open `index.html` directly in Chrome/Edge, or run a local server (recommended for Web Speech API microphone access):

```bash
python -m http.server 8765
```

Then visit `http://localhost:8765`.
