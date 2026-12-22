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
