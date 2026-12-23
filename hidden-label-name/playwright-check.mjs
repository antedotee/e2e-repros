import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { expect } from '@playwright/test';

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(readFileSync(new URL('./site/index.html', import.meta.url), 'utf8'));
for (const [role, name] of [['group', 'Billing address'], ['figure', 'Revenue chart'], ['table', 'Prices'], ['textbox', 'Email']]) {
  const found = page.getByRole(role, { name, exact: true });
  await expect(found).toHaveCount(1);
  await expect(found).toHaveAccessibleName(name, { timeout: 1000 });
  console.log(`Playwright: ${role} "${name}" passes toHaveCount(1) and toHaveAccessibleName`);
}
await browser.close();
