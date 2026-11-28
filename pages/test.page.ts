import test, { Locator, Page } from "@playwright/test";

export class TestPage {

  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly addToCartItem: Locator;
  readonly shoppingCartLink: Locator;
  readonly productSortContainer: Locator;
  readonly checkoutButton: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly generatePdfButton: Locator;
  readonly backToProductsButton: Locator;
  readonly DownArrow: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = this.page.locator('[data-test="username"]');
    this.passwordInput = this.page.locator('[data-test="password"]');
    this.loginButton = this.page.locator('[data-test="login-button"]');
    this.addToCartItem = this.page.locator('[data-test="add-to-cart-sauce-labs-onesie"]');
    this.productSortContainer = this.page.locator('[data-test="product-sort-container"]');
    this.shoppingCartLink = this.page.locator('[data-test="shopping-cart-link"]');
    this.checkoutButton = this.page.locator('[data-test="checkout"]');
    this.firstNameInput = this.page.locator('[data-test="firstName"]');
    this.lastNameInput = this.page.locator('[data-test="lastName"]');
    this.postalCodeInput = this.page.locator('[data-test="postalCode"]');
    this.continueButton = this.page.locator('[data-test="continue"]');
    this.finishButton = this.page.locator('[data-test="finish"]');
    this.generatePdfButton = this.page.locator('[data-test="generate-pdf-order"]');
    this.backToProductsButton = this.page.locator('[data-test="back-to-products"]');
    this.DownArrow = this.page.locator('body');
  }
  async login() {
    await this.usernameInput.fill(process.env.SAUCE_USERNAME!);
    await this.passwordInput.fill(process.env.SAUCE_PASSWORD!);
    await this.loginButton.click();
  }

  async addToCart() {
    await this.productSortContainer.selectOption('lohi');
    await this.page.waitForTimeout(1000);
    await this.addToCartItem.click();
    await this.shoppingCartLink.click();
  }

  async checkout(firstName: string, lastName: string, postalCode: string) {
    await this.checkoutButton.click();
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.DownArrow.press('ArrowDown');
    await this.continueButton.click();
    await this.page.waitForTimeout(1000);
    for (let i = 0; i < 4; i++) {
    await this.DownArrow.press('ArrowDown');
}
    await this.finishButton.click();
  }

  async generatePdf() {
    await this.generatePdfButton.click();
    const downloadPromise = this.page.waitForEvent('download');
    const download = await downloadPromise;
    await download.saveAs('downloads/order.pdf');
  }

  async backToProducts() {
    await this.backToProductsButton.click();
  }

  async navigateTO() {
    await this.page.goto(process.env.BASE_URL!);
  }
}

