
import { generateStandaloneCatalogHTML } from './src/exporter';
import { DEFAULT_PROJECTS } from './src/defaultData';
import puppeteer from 'puppeteer';

const html = generateStandaloneCatalogHTML(DEFAULT_PROJECTS[0], []);

(async () => {
  const browser = await puppeteer.launch({ 
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'] 
  });
  const page = await browser.newPage();
  
  await page.setContent(html, { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 500));

  const fnStr = await page.evaluate(() => {
    return (window as any).handleAndroidBackButton.toString();
  });

  console.log('Function string:
', fnStr);
  await browser.close();
})();
