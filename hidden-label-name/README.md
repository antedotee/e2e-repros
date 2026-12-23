# Hidden label name

`site/index.html` names four controls with a hidden `<legend>`, `<figcaption>`, `<caption>`, and `<label for>`.
Each test finds the control with `getByRole(role, { name })`, then checks `toHaveAccessibleName(name)`.

```sh
npm install
npx playwright install chromium
npx e2e run          # 4 tests fail: toHaveCount(1) passes, toHaveAccessibleName reads ""
npm run playwright   # Playwright passes the same two assertions on the same page
```
