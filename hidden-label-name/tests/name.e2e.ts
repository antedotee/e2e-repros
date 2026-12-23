import { test, expect } from 'e2e';

const cases = [
  ['group', 'Billing address'],
  ['figure', 'Revenue chart'],
  ['table', 'Prices'],
  ['textbox', 'Email'],
] as const;

for (const [role, name] of cases) {
  test(`a ${role} found by its hidden label keeps that name`, async ({ app, screen }) => {
    await app.open('/');
    const found = screen.getByRole(role, { name });
    await expect(found).toHaveCount(1);
    await expect(found).toHaveAccessibleName(name, { timeout: 1000 });
  });
}
