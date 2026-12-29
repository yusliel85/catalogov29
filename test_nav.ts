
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
  
  const jsErrors = [];
  page.on('pageerror', err => jsErrors.push(err.message));

  await page.setContent(html, { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 500));

  // 1. Test clicking product detail
  await page.evaluate(() => {
    window.openProductDetail('prod-1');
  });
  await new Promise(r => setTimeout(r, 300));
  const modalOpen = await page.evaluate(() => !!document.getElementById('standalone-product-modal'));
  console.log('Product detail opened:', modalOpen);

  // 2. Test closing product detail
  await page.evaluate(() => {
    window.closeProductDetailModal();
  });
  await new Promise(r => setTimeout(r, 300));
  const modalClosed = await page.evaluate(() => !document.getElementById('standalone-product-modal'));
  console.log('Product detail closed:', modalClosed);

  // 3. Test back button when nothing is open -> triggers exit modal
  await page.evaluate(() => {
    window.handleAndroidBackButton();
  });
  await new Promise(r => setTimeout(r, 300));
  const exitModalOpen = await page.evaluate(() => !!document.getElementById('exit-confirm-modal-overlay'));
  console.log('Exit modal displayed when on home:', exitModalOpen);

  // 4. Test closing exit modal
  await page.evaluate(() => {
    window.closeExitModal();
  });
  await new Promise(r => setTimeout(r, 300));
  const exitModalClosed = await page.evaluate(() => !document.getElementById('exit-confirm-modal-overlay'));
  console.log('Exit modal closed:', exitModalClosed);

  console.log('Runtime Errors:', jsErrors);
  await browser.close();

  if (!modalOpen || !modalClosed || !exitModalOpen || !exitModalClosed || jsErrors.length > 0) {
    console.error('Interaction test failed');
    process.exit(1);
  }
  console.log('>>> ALL INTERACTION TESTS PASSED! <<<');
})();
