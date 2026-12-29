# SauceDemo Login Test Plan

## Scope

Validate the login flow at `https://www.saucedemo.com/` for:

- Successful login with `standard_user`
- Locked-out-user error
- Missing username
- Missing password
- Invalid username/password combination

All valid passwords are `secret_sauce`.

## Project placement

- Spec: `tests/login.spec.ts`
- Page object: `src/pages/LoginPage.ts`
- Reuse `BasePage` and `src/fixtures/base.ts`
- Test data: extend `tests/data/user.json` with invalid credentials
- Tag each scenario with `@smoke`, `@critical`, or `@regression` as appropriate

## Shared setup

Each test must:

1. Navigate to `https://www.saucedemo.com/`
2. Confirm the Username textbox and Password textbox are visible
3. Perform the scenario through the page object
4. Use web-first assertions only

Page Object locators should use accessible labels and roles:

- Username: `page.getByLabel('Username')`
- Password: `page.getByLabel('Password')`
- Login: `page.getByRole('button', { name: 'Login' })`
- Error: `page.locator('[data-test="error"]')` (no role/name is exposed for the alert)

## Test scenarios

### 1. Standard user login succeeds

**Tag:** `@smoke @critical`

**Steps:**

1. Enter `standard_user` as the username.
2. Enter `secret_sauce` as the password.
3. Click **Login**.

**Assertions:**

- The URL is `https://www.saucedemo.com/inventory.html`
- The inventory page heading/title area contains `Products`
- At least one inventory item is visible

### 2. Locked-out user is rejected

**Tag:** `@critical`

**Steps:**

1. Enter `locked_out_user` as the username.
2. Enter `secret_sauce` as the password.
3. Click **Login**.

**Assertions:**

- The URL remains `https://www.saucedemo.com/`
- The error alert is visible
- The error text is `Epic sadface: Sorry, this user has been locked out.`
- No inventory page content is displayed

### 3. Empty username submission

**Tag:** `@regression`

**Steps:**

1. Leave the username empty.
2. Enter `secret_sauce` as the password.
3. Click **Login**.

**Assertions:**

- The URL remains `https://www.saucedemo.com/`
- The error alert is visible
- The error text is `Epic sadface: Username is required`
- The Password field retains `secret_sauce`

### 4. Empty password submission

**Tag:** `@regression`

**Steps:**

1. Enter `standard_user` as the username.
2. Leave the password empty.
3. Click **Login**.

**Assertions:**

- The URL remains `https://www.saucedemo.com/`
- The error alert is visible
- The error text is `Epic sadface: Password is required`
- The Username field retains `standard_user`

### 5. Invalid credentials

**Tag:** `@critical`

**Data:** Add a distinct invalid credential pair to `tests/data/user.json`, for example `invalid_user` / `wrong_password`.

**Steps:**

1. Enter the invalid username.
2. Enter the invalid password.
3. Click **Login**.

**Assertions:**

- The URL remains `https://www.saucedemo.com/`
- The error alert is visible
- The error text is `Epic sadface: Username and password do not match any user in this service`
- No inventory page content is displayed

## Page Object contract

`LoginPage` should extend `BasePage`, declare locators in the constructor, and expose actions only:

- `goto(): Promise<void>`
- `login(username: string, password: string): Promise<void>`

The test file should own all assertions. Do not add `expect()` calls to page objects.

## Cleanup

Do not use `page.waitForTimeout`, `waitForSelector`, or `page.evaluate`. Reloading or visiting the login URL between isolated tests is sufficient; Playwright's default fresh browser context also prevents session leakage.
