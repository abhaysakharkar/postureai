# 🧍 PostureAI
Stop slouching at your desk. PostureAI watches your posture through your webcam in real-time, tracks head, shoulders and spine, and sends desktop notifications when you've been sitting badly — even when the browser is in the background.

> Real-time posture monitor that runs **100% locally in your browser** — no API key, no cloud, no data sent anywhere.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)
![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20Mac%20%7C%20Linux-lightgrey)
![Dependencies](https://img.shields.io/badge/dependencies-zero-success)

---

## 📸 Demo

<!-- Replace with your own screenshots after setup -->
| Live Feed + Skeleton | Sidebar Checkpoints |
|---|---|
| ![Live Feed](docs/screenshots/live-feed.png) | ![Sidebar](docs/screenshots/sidebar.png) |

---

## ✨ Features

- **Real-time pose detection** using [MediaPipe Pose](https://google.github.io/mediapipe/solutions/pose) — runs entirely in the browser via WebGL
- **10 body checkpoints** across three zones:
  - 🔵 **Head & Neck** — head tilt, forward head, neck angle, ear–shoulder alignment
  - 🟡 **Shoulders** — shoulder level, elevation (shrugging), rounding
  - 🟣 **Spine & Torso** — lateral lean, torso vertical angle, slouch/hunch
- **OS-level desktop notifications** via Service Worker — alerts fly out over any active app (Word, VS Code, etc.)
- **Smart throttling** — only alerts after N continuous seconds of bad posture (configurable)
- **Background Web Worker** — analysis keeps running when you switch tabs
- **Colour-coded skeleton overlay** — blue (head), yellow (shoulders), purple (spine)
- **Session stats** — good vs poor posture %, frames analysed, session time
- **Zero dependencies** — server uses only Node.js built-ins

---

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org) v14 or higher (only needed to run the local server)

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/postureai.git
cd postureai
```

### 2. Start the server

**Windows:**
```
Double-click START.bat
```

**Mac / Linux:**
```bash
node server.js
```

### 3. Open in browser

The browser opens automatically at **http://localhost:3333**

If it doesn't, open it manually in Chrome or Edge.

### 4. Enable notifications (optional but recommended)

1. Click **▶ Start Camera** and allow camera access
2. Toggle **Notifications** ON in the sidebar
3. Click **⚙ Setup** and follow the Windows guide
4. Click **🧪 Send Test Notification** — switch to another app to verify it appears

---

## 📁 Project Structure

```
postureai/
│
├── public/
│   ├── index.html        # Full PostureAI single-page app
│   └── sw.js             # Service Worker — enables OS-level notifications
│
├── docs/
│   └── screenshots/      # Place your screenshots here for the README
│
├── server.js             # Local Node.js server (zero npm dependencies)
├── START.bat             # Windows one-click launcher
├── .gitignore
└── README.md
```

---

## 🔬 How It Works

### Pose Detection
MediaPipe Pose detects 33 body landmarks from your webcam feed at ~30fps using WebGL acceleration. PostureAI uses a subset of these landmarks:

| Landmark Index | Body Part |
|---|---|
| 0 | Nose |
| 7, 8 | Left ear, Right ear |
| 11, 12 | Left shoulder, Right shoulder |
| 13, 14 | Left elbow, Right elbow |
| 23, 24 | Left hip, Right hip |

### Posture Scoring
Each checkpoint subtracts points from a base score of 100:

| Checkpoint | Metric | Good | Warn | Bad |
|---|---|---|---|---|
| Head Tilt | Ear Y-difference angle | < 5° | 5–12° | > 12° |
| Forward Head | Nose X vs shoulder midpoint | < 12% | 12–25% | > 25% |
| Neck Angle | Nose-to-shoulder from vertical | < 15° | 15–28° | > 28° |
| Ear–Shoulder | Horizontal offset ratio | < 8% | 8–18% | > 18% |
| Shoulder Level | Shoulder height difference | < 5° | 5–12° | > 12° |
| Shoulder Elevation | Ear-to-shoulder gap ratio | > 0.8 | 0.5–0.8 | < 0.5 |
| Shoulder Rounding | Elbow-to-shoulder X offset | < 5% | 5–18% | > 18% |
| Spine Lean | Shoulder vs hip midpoint X | < 6% | 6–15% | > 15% |
| Torso Vertical | Shoulder-to-hip angle | < 8° | 8–18° | > 18° |
| Slouch / Hunch | Shoulder/hip width ratio | > 0.82 | 0.65–0.82 | < 0.65 |

### Why a Local Server?
Browsers block Service Workers on `file://` URLs — it's a hard security rule. Service Workers are required for OS-level notifications (the kind that appear over other apps). Running on `http://localhost` gives the Service Worker a proper origin scope to register with.

### Notification Stack
```
Bad posture detected
    ↓
Sustained for N seconds (configurable, default 10s)
    ↓
Cooldown check (default 2 min since last alert)
    ↓
Service Worker fires showNotification()
    ↓
Windows / macOS notification system
    ↓
Flies out over any active application ✅
```

---

## ⚙️ Configuration

All settings are adjustable in the sidebar at runtime:

| Setting | Default | Description |
|---|---|---|
| Skeleton Overlay | On | Draw colour-coded pose landmarks on video |
| Alert Banner | On | Show warning bar at top of app |
| Notifications | Off | Desktop alerts via Service Worker |
| Alert After | 10s | Seconds of sustained bad posture before alert fires |
| Cooldown | 2 min | Minimum time between consecutive alerts |

---

## 🪟 Windows Notification Setup

If notifications don't appear over other apps:

1. **Windows Settings** → System → Notifications → **ON**
2. Scroll to **Microsoft Edge** (or Chrome) in the app list → Enable **Banners**
3. **Focus Assist** → set to **Off** (or add the browser to priority apps)
4. Use the **🧪 Test** button in the app to verify

---

## 🛠 Troubleshooting

**Camera not working?**
- Click "Allow" when the browser asks for camera permission
- Only one application can use the camera at a time — close other apps using it

**Pose not detecting?**
- Make sure your head and shoulders are clearly visible in frame
- Improve lighting — MediaPipe works best with good, even light
- Sit back so your upper torso is in frame

**Port 3333 already in use?**
Edit line 8 of `server.js`:
```js
const PORT = 3334; // change to any free port
```

**Service Worker not registering?**
- Must be accessed via `http://localhost:3333`, not opened as a file
- Try a hard refresh: `Ctrl + Shift + R`
- Check browser console for errors

---

## 🔒 Privacy

- **No data leaves your device.** The camera feed is processed entirely by MediaPipe running in your browser.
- **No API keys, no accounts, no analytics.**
- The local server only serves static files and does not log requests.

---

## 📄 License

MIT © [Your Name]

---

## 🙏 Acknowledgements

- [MediaPipe Pose](https://google.github.io/mediapipe/solutions/pose) by Google — for the pose landmark detection model
- [MediaPipe JS Solutions](https://www.npmjs.com/package/@mediapipe/pose) — CDN-served WASM model used in this project
