import puppeteer from "puppeteer-core";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

async function main() {
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: "new",
    args: ["--no-sandbox"]
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 428, height: 926, isMobile: true });
  await page.goto("https://wedding-card-alpha-two.vercel.app", { waitUntil: "networkidle2" });

  const data = await page.evaluate(() => {
    const waLink = document.querySelector('a[href*="wa.me"]')?.getAttribute("href");
    const telLinks = Array.from(document.querySelectorAll('a[href^="tel:"]')).map(a => a.innerText.trim());
    return { waLink, telLinks };
  });

  console.log("Live Verified Numbers:", JSON.stringify(data, null, 2));
  await browser.close();
}

main().catch(console.error);

