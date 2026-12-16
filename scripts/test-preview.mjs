import puppeteer from "puppeteer-core";
import fs from "node:fs";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

// HTML testbed to preview different typographic layouts for:
// HUZAIFA
// with
// DAUGHTER OF KAMRAN AHMED
const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Parisienne&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    .font-serif { font-family: 'Cormorant Garamond', Georgia, serif; }
    .font-script { font-family: 'Parisienne', cursive; }
  </style>
</head>
<body class="bg-[#370914] text-[#F9F4E9] p-4 flex flex-col gap-12 items-center justify-center min-h-screen">

  <!-- Variant 1: Exact same class name as HUZAIFA directly on DAUGHTER OF KAMRAN AHMED -->
  <div class="w-full max-w-2xl text-center border border-[#BA8A45]/30 p-6 rounded-xl">
    <p class="text-xs text-[#D7B87B] mb-4">Variant 1: Direct identical styling (text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-[0.16em] uppercase)</p>
    <h1 class="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-[0.16em] uppercase text-[#F9F4E9] font-normal leading-none">
      HUZAIFA
    </h1>
    <span class="font-script text-4xl sm:text-5xl md:text-6xl text-[#D7B87B] my-2 block">with</span>
    <h2 class="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-[0.16em] uppercase text-[#F9F4E9] font-normal leading-tight">
      DAUGHTER OF KAMRAN AHMED
    </h2>
  </div>

  <!-- Variant 2: Multi-line where both lines of DAUGHTER OF KAMRAN AHMED have identical font size to HUZAIFA -->
  <div class="w-full max-w-2xl text-center border border-[#BA8A45]/30 p-6 rounded-xl">
    <p class="text-xs text-[#D7B87B] mb-4">Variant 2: Two lines, each line same font size as HUZAIFA</p>
    <h1 class="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-[0.16em] uppercase text-[#F9F4E9] font-normal leading-none">
      HUZAIFA
    </h1>
    <span class="font-script text-4xl sm:text-5xl md:text-6xl text-[#D7B87B] my-2 block">with</span>
    <h2 class="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-[0.16em] uppercase text-[#F9F4E9] font-normal leading-tight">
      <span class="block">DAUGHTER OF</span>
      <span class="block">KAMRAN AHMED</span>
    </h2>
  </div>

  <!-- Variant 3: Kamran Ahmed matching Huzaifa, and Daughter of also in serif same size -->
  <div class="w-full max-w-2xl text-center border border-[#BA8A45]/30 p-6 rounded-xl">
    <p class="text-xs text-[#D7B87B] mb-4">Variant 3: Balanced uppercase matching Huzaifa</p>
    <h1 class="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.16em] uppercase text-[#F9F4E9] font-normal leading-none">
      HUZAIFA
    </h1>
    <span class="font-script text-3xl sm:text-4xl md:text-5xl text-[#D7B87B] my-1 block">with</span>
    <h2 class="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.16em] uppercase text-[#F9F4E9] font-normal leading-tight">
      <span class="block text-2xl sm:text-4xl md:text-5xl tracking-[0.2em] text-[#D7B87B] font-light mb-1">DAUGHTER OF</span>
      <span>KAMRAN AHMED</span>
    </h2>
  </div>

</body>
</html>
`;

fs.writeFileSync("scripts/preview-variants.html", html);

async function run() {
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  // Mobile screenshot (iPhone 12 Pro Max: 428px)
  const page = await browser.newPage();
  await page.setViewport({ width: 428, height: 1600, isMobile: true, deviceScaleFactor: 2 });
  await page.goto("file:///" + process.cwd().replace(/\\/g, "/") + "/scripts/preview-variants.html", { waitUntil: "networkidle2" });
  await page.screenshot({ path: "scripts/preview-mobile.png", fullPage: true });

  // Desktop screenshot (1200px)
  await page.setViewport({ width: 1200, height: 1600 });
  await page.screenshot({ path: "scripts/preview-desktop.png", fullPage: true });

  console.log("Screenshots captured!");
  await browser.close();
}

run().catch(console.error);

