import puppeteer from "puppeteer-core";
import { spawn } from "node:child_process";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

async function main() {
  const server = spawn("npx", ["next", "start", "-p", "3004"], { shell: true });
  await new Promise(r => setTimeout(r, 3500));

  try {
    const browser = await puppeteer.launch({
      executablePath: chromePath,
      headless: "new",
      args: ["--no-sandbox"]
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 428, height: 926, isMobile: true });
    await page.goto("http://localhost:3004", { waitUntil: "networkidle2" });

    const data = await page.evaluate(() => {
      const waLink = document.querySelector('a[href*="wa.me"]')?.getAttribute("href");
      const telLinks = Array.from(document.querySelectorAll('a[href^="tel:"]')).map(a => ({
        href: a.getAttribute("href"),
        text: a.innerText.trim()
      }));
      return { waLink, telLinks };
    });

    console.log("Verification data:", JSON.stringify(data, null, 2));
    await browser.close();
  } finally {
    server.kill();
  }
}

main().catch(console.error);

