import { loadCredentials } from '../../configs/environment.js';
import { expect, test } from '../../fixtures/auth.fixture.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { MainPage } from '../../pages/mainPage.js';
import { ProfilePage } from '../../pages/profilePage.js';

test('пустая форма показывает ошибки email и пароля', async ({ page }) => {
  const mainPage = new MainPage(page);
  const loginPopupPage = new LoginPopupPage(page);
  await mainPage.open();
  await mainPage.openLogin();

  await loginPopupPage.submit();

  await expect(loginPopupPage.emailError).toHaveText('Email обязателен');
  await expect(loginPopupPage.passwordError).toHaveText('Пароль обязателен');
});

test('вход через API показывает email в профиле', async ({ authedPage }) => {
  const mainPage = new MainPage(authedPage);
  const profilePage = new ProfilePage(authedPage);
  const { email } = loadCredentials();

  await mainPage.openProfile();

  await expect(profilePage.emailAddress(email)).toBeVisible();
});
