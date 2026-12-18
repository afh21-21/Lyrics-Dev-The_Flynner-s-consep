## Lyrics-Dev-The_Flynner-s-consep

> **"Zero Bloat. Total Control."**  
> A lightweight, headless **VS Code-themed lyric animation video renderer** built from scratch using pure HTML, CSS, JavaScript, `puppeteer-core`, and `ffmpeg` — no After Effects, no Canva, no CapCut templates.

Built over 2 weeks of pure trial, error, and imagination on resource-constrained hardware. Designed as the core video engine for **WolfieMD**.

---

## ✨ Features

- **Pure Black (OLED) VS Code Theme** — Crisp `#000000` background with high-contrast syntax highlighting (`async`, `const`, `await`, `if`/`else`, strings, functions, properties).
- **Dynamic "Cat-and-Mouse" Camera** — Real-time macro close-up tracking that pauses `0.2s` before chasing the cursor, with smooth `lerp` damping, zero teleporting between lines, and subtle 3D `rotateY` tilts that follow cursor direction.
- **Typewriter & Autocomplete Pop-up** — Smooth character-by-character typing tuned for `60fps` (+0.3s pacing buffer), complete with blinking cursor, git-diff green indicators, and VS Code-style autocomplete suggestions.
- **Animated Terminal Outro** — Automatically triggers `> bun run loveOptions.ts` after line 5 completes, pans down to focus on the terminal, outputs `✓ done · 0 errors`, and smoothly zooms out to the full window.
- **Optional Audio Muxing** — Automatically detects and merges `audio.mp3` into the final `output.mp4` if placed in the root directory.
- **HTML/Regex-Safe Escaping** — Uses `\x26` hex escapes to prevent accidental quote/entity breakage.

---

## 📁 Project Structure

```text
Lyrics-Dev-The_Flynner-s-consep-/
├── LICENSE          # Apache-2.0 License
├── package.json     # Node.js dependencies (puppeteer-core, etc.)
├── render.js        # Headless Chromium frame capture & FFmpeg pipe
└── template.html    # Pure black VS Code UI, syntax highlighter & camera engine

```

---

## 🚀 Getting Started

### Prerequisites

* **Node.js** (ES Modules enabled)
* **Chromium** (default path in `render.js`: `/usr/bin/chromium`)
* **FFmpeg** installed and available in your `PATH`

### Installation & Usage

```bash
git clone [https://github.com/afh21-21/Lyrics-Dev-The_Flynner-s-consep-.git](https://github.com/afh21-21/Lyrics-Dev-The_Flynner-s-consep-.git)
cd Lyrics-Dev-The_Flynner-s-consep-
npm install

```

1. *(Optional)* Place an `audio.mp3` file in the project root to sync audio automatically.
2. Run the renderer:

```bash
node render.js

```

3. Your rendered video will be saved as **`output.mp4`** (`1280×720`, `H.264`, `yuv420p`).

### Live Preview (Browser)

Simply open `template.html` directly in Chromium/Chrome (without `?headless=1`) to preview the animation in real time with auto-looping playback.

---

## 🛠️ Tested On (Potato-Friendly)

Engineered to run smoothly without needing heavy GPU VRAM:

* **CPU:** Intel® Core™ i3-10100F / i3-10105F (4C/8T)
* **RAM:** 4 GB DDR4 Single Channel
* **GPU:** NVIDIA® GeForce® GT 730 (Fermi)
* **OS:** Arch Linux

---

## 📄 License

Licensed under the [Apache-2.0 License](https://www.google.com/search?q=LICENSE).

Crafted by **afh21-21** (`⌬The_Flynner's⌬`).

```

```
