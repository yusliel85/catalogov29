import puppeteer from 'puppeteer';

async function takeScreenshots() {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  
  await page.goto('http://localhost:3000/test-catalog.html', { waitUntil: 'networkidle0' });

  // 1. Initial screenshot
  await page.screenshot({ path: './public/test-1-initial.png' });
  console.log('Saved test-1-initial.png');

  // 2. Open hamburger menu
  await page.tap('#btn-header-menu');
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: './public/test-2-menu.png' });
  console.log('Saved test-2-menu.png');

  // 3. Click Salir del Catálogo
  const salirBtn = await page.$('button[onclick*="openExitModal"]');
  console.log('Salir button found:', !!salirBtn);
  if (salirBtn) {
    await salirBtn.tap();
  }
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: './public/test-3-salir-modal.png' });
  console.log('Saved test-3-salir-modal.png');

  // Check if exit modal is visible in DOM
  const modalInfo = await page.evaluate(() => {
    const el = document.getElementById('exit-confirm-modal-overlay');
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const card = document.getElementById('exit-confirm-modal-card');
    const cardRect = card ? card.getBoundingClientRect() : null;
    return {
      overlayRect: { top: rect.top, left: rect.left, width: rect.width, height: rect.height },
      cardRect: cardRect ? { top: cardRect.top, left: cardRect.left, width: cardRect.width, height: cardRect.height } : null,
      cardText: card ? card.innerText : null
    };
  });
  console.log('Modal visible info:', JSON.stringify(modalInfo, null, 2));

  // 4. Click Cancelar
  const cancelBtn = await page.$('#btn-exit-cancel');
  if (cancelBtn) {
    await cancelBtn.tap();
  }
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: './public/test-4-canceled.png' });
  console.log('Saved test-4-canceled.png');

  // 5. Test physical Back button
  await page.evaluate(() => {
    window.handleAndroidBackButton();
  });
  await new Promise(r => setTimeout(r, 300));
  await page.screenshot({ path: './public/test-5-back-modal.png' });
  console.log('Saved test-5-back-modal.png');

  const backModalInfo = await page.evaluate(() => {
    const el = document.getElementById('exit-confirm-modal-overlay');
    if (!el) return null;
    const card = document.getElementById('exit-confirm-modal-card');
    return {
      exists: true,
      text: card ? card.innerText : null
    };
  });
  console.log('Back modal info:', JSON.stringify(backModalInfo, null, 2));

  await browser.close();
}

takeScreenshots().catch(err => {
  console.error('Screenshot test failed:', err);
  process.exit(1);
});
