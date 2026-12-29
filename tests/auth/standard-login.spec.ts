import { readFileSync } from 'node:fs';
import path from 'node:path';
import { test, expect } from '../../src/fixtures/base';
import { LoginPage } from '../../src/pages/LoginPage';

const users = JSON.parse(
  readFileSync(path.join(process.cwd(), 'tests/data/users.json'), 'utf8'),
) as {
  standard: {
    username: string;
    password: string;
  };
};

test('standard user can log in @smoke @critical', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await test.step('Open the login page', async () => {
    await loginPage.goto();
  });

  await test.step('Log in with the standard user', async () => {
    const inventoryPage = await loginPage.login(
      users.standard.username,
      users.standard.password,
    );

    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(inventoryPage.title).toBeVisible();
    await expect(inventoryPage.inventoryItems.first()).toBeVisible();
  });
});
