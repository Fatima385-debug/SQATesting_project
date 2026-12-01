
const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  await page.goto('https://automationintesting.online/', {
    waitUntil: 'domcontentloaded'
  });

  await page.waitForTimeout(5000);

  const elements = await page.locator(
    'input, textarea, button, select, a'
  ).evaluateAll(items =>
    items.map(el => ({
      tag: el.tagName,
      type: el.getAttribute('type'),
      name: el.getAttribute('name'),
      id: el.id,
      placeholder: el.getAttribute('placeholder'),
      ariaLabel: el.getAttribute('aria-label'),
      text: el.innerText?.trim()
    }))
  );

  console.log(JSON.stringify(elements, null, 2));

  await page.screenshot({
    path: 'website-inspection.png',
    fullPage: true
  });

  await browser.close();
})();
