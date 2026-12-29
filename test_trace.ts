
import { generateStandaloneCatalogHTML } from './src/exporter';
import { DEFAULT_PROJECTS } from './src/defaultData';
import puppeteer from 'puppeteer';

let html = generateStandaloneCatalogHTML(DEFAULT_PROJECTS[0], []);
// Inject console.log in handleAndroidBackButton steps
html = html.replace('window.handleAndroidBackButton = function() {', 'window.handleAndroidBackButton = function() { console.log("BACK_BTN: started");');
html = html.replace('window.closeImageZoomModal();
          return;', 'window.closeImageZoomModal(); console.log("BACK_BTN: step 1"); return;');
html = html.replace('window.closeExitModal();
          return;', 'window.closeExitModal(); console.log("BACK_BTN: step 2"); return;');
html = html.replace('window.closeProductDetailModal();
          return;', 'window.closeProductDetailModal(); console.log("BACK_BTN: step 3"); return;');
html = html.replace('window.closePromoDetailModal();
          return;', 'window.closePromoDetailModal(); console.log("BACK_BTN: step 4"); return;');
html = html.replace('window.closeInfoModal();
          return;', 'window.closeInfoModal(); console.log("BACK_BTN: step 5"); return;');
html = html.replace('window.closeMainMenu();
          return;', 'window.closeMainMenu(); console.log("BACK_BTN: step 6"); return;');

(async () => {
  const browser = await puppeteer.launch({ 
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'] 
  });
  const page = await browser.newPage();
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));

  await page.setContent(html, { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 500));

  await page.evaluate(() => {
    (window as any).handleAndroidBackButton();
  });

  await browser.close();
})();
