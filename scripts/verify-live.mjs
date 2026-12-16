import puppeteer from "puppeteer-core";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

async function main() {
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 428, height: 926, isMobile: true, hasTouch: true });
  await page.goto("https://wedding-card-alpha-two.vercel.app", { waitUntil: "networkidle2" });

  const data = await page.evaluate(() => {
    const headings = Array.from(document.querySelectorAll("h1, h2, h3")).map(h => h.innerText);
    const mapBtn = document.querySelector('a[href="https://maps.app.goo.gl/UuqkycSs9goaqsxU7"]');
    return {
      headings,
      hasMapLink: !!mapBtn,
      mapHref: mapBtn ? mapBtn.getAttribute("href") : null,
      hasKashaf: /kashaf/i.test(document.body.innerText)
    };
  });

  console.log("Live Verification:", JSON.stringify(data, null, 2));
  await browser.close();
}

main().catch(console.error);

