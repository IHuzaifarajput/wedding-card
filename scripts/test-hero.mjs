import puppeteer from "puppeteer-core";
import fs from "node:fs";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const testHtml = `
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
<body class="bg-[#2A060F] text-[#F9F4E9] flex flex-col items-center justify-center min-h-screen p-4">

  <div class="w-full max-w-4xl text-center flex flex-col items-center">
    <!-- Star -->
    <div class="mb-4 text-[#D7B87B]/70">✦</div>

    <!-- Groom -->
    <h1 class="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.16em] uppercase text-[#F9F4E9] font-normal leading-none drop-shadow-lg">
      HUZAIFA
    </h1>

    <!-- with -->
    <span class="font-script text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#D7B87B] my-2 sm:my-3 font-normal transform -rotate-3 filter drop-shadow">
      with
    </span>

    <!-- Bride: Daughter of Kamran Ahmed - exact same size as Huzaifa -->
    <h2 class="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.16em] uppercase text-[#F9F4E9] font-normal leading-tight drop-shadow-lg">
      <span class="block">DAUGHTER OF</span>
      <span class="block mt-1 sm:mt-2">KAMRAN AHMED</span>
    </h2>

    <!-- Divider -->
    <div class="w-48 h-[1px] bg-[#BA8A45]/50 my-6"></div>

    <p class="font-sans text-xs sm:text-sm uppercase tracking-[0.3em] text-[#D7B87B] font-semibold">
      VALIMA CELEBRATION
    </p>
    <p class="font-serif text-xl sm:text-2xl tracking-[0.22em] text-[#EEE2CF] font-light mt-1">
      28 · 12 · 2026
    </p>
  </div>

</body>
</html>
`;

fs.writeFileSync("scripts/test-hero-layout.html", testHtml);

async function main() {
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: "new",
    args: ["--no-sandbox"]
  });

  // Mobile screenshot (428x926)
  const page = await browser.newPage();
  await page.setViewport({ width: 428, height: 926, isMobile: true, deviceScaleFactor: 2 });
  await page.goto("file:///" + process.cwd().replace(/\\/g, "/") + "/scripts/test-hero-layout.html");
  await page.screenshot({ path: "scripts/hero-mobile.png" });

  // Desktop screenshot (1440x900)
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.screenshot({ path: "scripts/hero-desktop.png" });

  console.log("Hero layout test screenshots captured!");
  await browser.close();
}

main().catch(console.error);

