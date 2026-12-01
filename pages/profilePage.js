import { BasePage } from './basePage.js';

export class ProfilePage extends BasePage {
  constructor(page) {
    super(page);
    this.content = page.getByRole('main');
  }

  emailAddress(email) {
    return this.content.getByText(email, { exact: true });
  }
}
