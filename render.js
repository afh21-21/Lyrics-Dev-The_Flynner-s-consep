import puppeteer from "puppeteer-core";
import { spawn } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const FPS = 60;
const DURATION_MS = 14000;
const TOTAL_FRAMES = Math.ceil((DURATION_MS / 1000) * FPS);
const OUTPUT_FILE = path.join(__dirname, "output.mp4");
const AUDIO_FILE = path.join(__dirname, "audio.mp3");
const CHROME_PATH = "/usr/bin/chromium";

async function main() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });

  const fileUrl = `file://${path.join(__dirname, "template.html")}?headless=1`;
  await page.goto(fileUrl, { waitUntil: "networkidle0" });

  const ffmpegArgs = [
    "-y",
    "-f", "image2pipe",
    "-vcodec", "png",
    "-r", String(FPS),
    "-i", "-"
  ];

  // Otomatis gabungkan audio.mp3 jika file tersedia di folder yang sama
  if (fs.existsSync(AUDIO_FILE)) {
    ffmpegArgs.push("-i", AUDIO_FILE, "-c:a", "aac", "-shortest");
  }

  ffmpegArgs.push(
    "-c:v", "libx264",
    "-pix_fmt", "yuv420p",
    "-preset", "fast",
    "-crf", "20",
    OUTPUT_FILE
  );

  const ffmpeg = spawn("ffmpeg", ffmpegArgs);
  ffmpeg.stderr.on("data", () => {});

  console.log(`Rendering ${TOTAL_FRAMES} frames...`);
  for (let i = 0; i < TOTAL_FRAMES; i++) {
    const timeMs = (i / FPS) * 1000;
    await page.evaluate((t) => window.renderFrame(t), timeMs);
    const buffer = await page.screenshot({ type: "png" });
    ffmpeg.stdin.write(buffer);

    if (i % 30 === 0 || i === TOTAL_FRAMES - 1) {
      process.stdout.write(`\rProgress: ${i + 1}/${TOTAL_FRAMES}`);
    }
  }

  ffmpeg.stdin.end();
  await new Promise((resolve) => ffmpeg.on("close", resolve));
  await browser.close();
  console.log(`\nSelesai! Video tersimpan di: ${OUTPUT_FILE}`);
}

main().catch(console.error);