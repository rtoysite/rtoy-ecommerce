
import { test } from '@playwright/test';
import { expect } from '@playwright/test';

test('ProductScraper_2025-09-19', async ({ page, context }) => {
  
    // Navigate to URL
    await page.goto('https://qubanlvofficialstore.aliexpress.com/store/5368127/pages/all-items.html?spm=a2g0o.store_pc_allItems_or_groupList.pcShopHead_440776512.1&shop_sortType=bestmatch_sort&productGroupId=10000001078927&SearchText=&shop_filterType=');

    // Take screenshot
    await page.screenshot({ path: 'aliexpress_store_overview.png', { fullPage: true } });

    // Take screenshot
    await page.screenshot({ path: 'aliexpress_after_scroll.png', { fullPage: true } });
});