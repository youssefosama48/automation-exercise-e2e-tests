## E2E-801 - Registration and cleanup

Registers a new user with generated test data, verifies account creation, deletes the account and verifies deletion. It runs against the real site with no mocks.

```bash
npm ci
npx playwright install chromium
npx playwright test tests/e2e/user-registeration.spec.ts
```

Known limitation: if the test fails after the account is created and before deletion, the account is not cleaned up.

## E2E-802 - Support attachment workflow

Submits the form on `/contact_us` with dummy data and the checked-in file `test-data/files/support-attachment.txt`, accepts the confirmation dialog and asserts the success notice. It runs against the real site with no mocks.

```bash
npx playwright test tests/e2e/support-attachment.spec.ts
```

## E2E-803 - Invoice download

A setup project registers a disposable user and saves `storageState` to `playwright/.auth/user.json` (ignored by Git). The test buys one product with a dummy card, downloads the invoice and checks that the file exists, is not empty and has a plausible name. A cleanup project then deletes the user. It runs against the real site with no mocks.

```bash
npx playwright test tests/e2e/checkout-invoice.spec.ts
npx playwright show-report
```

Failure artifacts (trace and screenshot) are saved in `test-results/`.

Known limitations: the test depends on the public site, on product ID 2 costing Rs. 400, and may be affected by ads. Invoice content is not verified.

Third-party requests are blocked to stop ads from interrupting the run. The site's own responses are not mocked.
