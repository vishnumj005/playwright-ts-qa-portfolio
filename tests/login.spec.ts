import { test, expect } from '../fixtures/fixtures';

test.describe('Login', () => {

    test.beforeEach(async ({ loginPage }) => {
        await loginPage.goto();
    });

    test('standard user can log in', async ({ loginPage, page }) => {
        await loginPage.login('standard_user', 'secret_sauce');

        await expect(page).toHaveURL(/\/inventory\.html$/);
        await expect(page.getByTestId('title')).toHaveText('Products');
    });

    test('locked out user sees an error', async ({ loginPage }) => {
        await loginPage.login('locked_out_user', 'secret_sauce');

        await expect(loginPage.errorMessage).toContainText('locked out');
    });

    test('wrong password shows an error', async ({ loginPage }) => {
        await loginPage.login('standard_user', 'wrong_password');

        await expect(loginPage.errorMessage).toContainText('do not match');
    });

    test('empty username shows a required error', async ({ loginPage }) => {
        await loginPage.login('', 'secret_sauce');

        await expect(loginPage.errorMessage).toContainText('Username is required');
    });

    test('empty password shows a required error', async ({ loginPage }) => {
        await loginPage.login('standard_user', '');

        await expect(loginPage.errorMessage).toContainText('Password is required');
    });

});