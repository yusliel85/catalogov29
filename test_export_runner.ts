
import { generateStandaloneCatalogHTML } from './src/exporter';
import { DEFAULT_PROJECTS } from './src/defaultData';
import fs from 'fs';
import puppeteer from 'puppeteer';

const html = generateStandaloneCatalogHTML(DEFAULT_PROJECTS[0], []);
fs.writeFileSync('/tmp/test_catalog.html', html);

(async () => {
  const browser = await puppeteer.launch({ 
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'] 
  });
  const page = await browser.newPage();
  
  const errors = [];
  page.on('pageerror', err => {
    errors.push('PAGE_ERROR: ' + err.message);
  });
  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push('CONSOLE_ERROR: ' + msg.text());
    }
  });

  await page.goto('file:///tmp/test_catalog.html', { waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 1000));

  const title = await page.title();
  const rootContent = await page.evaluate(() => {
    const el = document.getElementById('app');
    return el ? el.innerHTML.length : 0;
  });
  const productsCount = await page.evaluate(() => {
    return document.querySelectorAll('[onclick*="openProductDetail"]').length;
  });

  console.log('Page Title:', title);
  console.log('#app HTML characters rendered:', rootContent);
  console.log('Product elements in DOM:', productsCount);
  console.log('Errors logged:', errors);

  await browser.close();
  if (errors.length > 0) {
    console.error('FAILED with errors');
    process.exit(1);
  } else if (rootContent < 100) {
    console.error('FAILED: page is empty');
    process.exit(1);
  } else {
    console.log('>>> PASSED: HTML EXPORT IS 100% WORKING, NOT BLANK, ZERO ERRORS! <<<');
  }
})();
