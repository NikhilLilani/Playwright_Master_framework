# Playwright Master Framework

A **multi-tenant Playwright + TypeScript test automation framework** built as a
template. Clone it, rename the four placeholder apps (`appA`, `appB`, `appC`,
`appD`) to your real products / brands / portals, plug in your URLs, and you
have a production-grade test suite.

---

## Why this layout?

Most real organisations run a few related products against the same QA team:
a web storefront, a mobile webview, a partner portal, an admin console. The
test code is **mostly shared infrastructure** (auth helpers, API clients,
fixtures, test data, utilities) and a **thin per-product layer** (page
objects, business-flow modules, and specs).

This repo encodes that split:

```
Playwright_Framework/
├── src/
│   ├── api/                  ← Shared API clients (Auth, Product, Order)
│   ├── config/               ← Central config; reads .env, exposes per-app baseURL + apiURL
│   ├── fixtures/             ← Playwright fixtures (authToken, loggedInPage)
│   ├── modules/              ← Business-flow modules — chain page objects into user journeys
│   │   ├── appA/
│   │   ├── appB/
│   │   ├── appC/
│   │   └── appD/
│   ├── pages/                ← Page Object Models — selectors + low-level actions
│   │   ├── appA/
│   │   ├── appB/
│   │   ├── appC/
│   │   └── appD/
│   ├── testdata/             ← JSON data files + TS types
│   │   ├── users.json
│   │   ├── products.json
│   │   └── types.ts
│   ├── tests/                ← Specs — one folder per app, mapped to Playwright projects
│   │   ├── appA/
│   │   ├── appB/
│   │   ├── appC/
│   │   └── appD/
│   └── utils/                ← Logger, WaitHelper, DataGenerator, ApiHelper
│
├── playwright.config.ts      ← One Playwright project per app
├── tsconfig.json             ← TS strict mode + path aliases (@pages, @modules, …)
├── package.json
├── .env.example              ← Copy to .env
└── .gitignore
```

The pattern is **POM → Module → Spec**:

1. **Page Object** (`pages/appA/AppALoginPage.ts`) holds selectors and atomic
   actions: `emailInput.fill(...)`, `submitButton.click()`.
2. **Module** (`modules/appA/AppALoginModule.ts`) composes page objects into
   business flows: `loginAs(email, password)`, `loginWithInvalid(...)`.
3. **Spec** (`tests/appA/login.spec.ts`) calls modules; no direct selector use.

This keeps specs short, readable, and **resilient** — when the login UI
changes, you fix the POM once and every spec keeps working.

---

## Quick start

```bash
# 1. Install dependencies
npm install
npx playwright install --with-deps

# 2. Configure
cp .env.example .env
# Edit .env with your base URLs and credentials

# 3. Run everything
npm test

# Or target one app
npm run test:appA

# Tag-based filtering
npm run test:smoke        # tests tagged @smoke
npm run test:regression   # tests tagged @regression

# Debug a test
npm run test:debug
npm run test:ui           # Playwright UI mode

# View HTML report after a run
npm run report
```

---

## Renaming the apps for your project

The framework ships with four placeholder app names: `appA`, `appB`, `appC`,
`appD`. Rename them to match your real products. For each one (example: rename
`appA` to `webStore`):

1. **Folders**:
   - `src/pages/appA/` → `src/pages/webStore/`
   - `src/modules/appA/` → `src/modules/webStore/`
   - `src/tests/appA/` → `src/tests/webStore/`
2. **Classes** — find/replace `AppA` → `WebStore` (case-preserving) across:
   - `src/pages/appA/*.ts`
   - `src/modules/appA/*.ts`
   - `src/tests/appA/*.ts`
   - `src/pages/index.ts`, `src/modules/index.ts`
3. **Config** (`src/config/index.ts`): rename the `appA` key to `webStore` and
   update the `displayName`.
4. **playwright.config.ts**: rename the project `name: 'appA'` to
   `name: 'webStore'` and the env var lookup `APP_A_BASE_URL` to
   `WEBSTORE_BASE_URL`.
5. **.env / .env.example**: rename `APP_A_BASE_URL` and `APP_A_API_URL`.
6. **package.json**: rename `test:appA` script.
7. **fixtures/auth.fixture.ts**: update the `AppKey` type union if the type
   inference doesn't carry through automatically.

VS Code: use **Edit → Replace in Files** (Ctrl+Shift+H) with
`Match Case` enabled to do all of the above in seconds.

> Don't have 4 apps? **Delete** the folders you don't need (`appC`, `appD`)
> and remove their entries from `playwright.config.ts` + the index barrels.

---

## Adding a new app to an existing setup

1. Copy `src/pages/appA/` → `src/pages/<newApp>/` and rename the classes
2. Copy `src/modules/appA/` → `src/modules/<newApp>/` and rename
3. Copy `src/tests/appA/` → `src/tests/<newApp>/` and update imports
4. Add a `<newApp>` entry to `src/config/index.ts` `apps` object
5. Add a project block to `playwright.config.ts`
6. Add `NEWAPP_BASE_URL` / `NEWAPP_API_URL` to `.env.example` and `.env`
7. Add a `test:<newApp>` npm script

---

## Selector conventions

This framework uses **semantic locators** by default — they survive UI
refactors much better than CSS or XPath:

| Use… | Instead of… |
|---|---|
| `page.getByRole('button', { name: /sign in/i })` | `page.locator('button.btn-primary')` |
| `page.getByLabel(/email/i)` | `page.locator('#email-input')` |
| `page.getByPlaceholder(/search/i)` | `page.locator('[name="q"]')` |
| `page.getByTestId('product-card')` | `page.locator('div.card.product')` |
| `page.getByText(/added to cart/i)` | `page.locator('.toast.success')` |

When you can't get a semantic locator (e.g. icon-only buttons), add a
`data-testid` to the component in your application code rather than reaching
for a CSS selector.

---

## Path aliases

`tsconfig.json` defines these aliases so imports stay readable:

```ts
import { Logger } from '@utils/Logger';
import { config } from '@config';
import { test, expect } from '@fixtures';
import { AppALoginPage } from '@pages/appA/AppALoginPage';
import { AuthApi } from '@api/AuthApi';
```

(The sample code in this repo uses **relative imports** so the framework runs
without any extra build setup, but you can switch to the aliases freely.)

---

## CI

The framework writes a JUnit XML report to `test-results/junit.xml` and the
HTML report to `playwright-report/`. Wire these into your CI provider:

- **GitHub Actions**: `actions/upload-artifact@v4` for the HTML report.
- **Azure DevOps**: `PublishTestResults@2` against `test-results/junit.xml`.
- **GitLab CI**: `artifacts.reports.junit: test-results/junit.xml`.

In CI the framework auto-enables retries=2 and workers=2; tune in
`playwright.config.ts`.

---

## License

MIT. Use this as a starting point for your own automation projects.
