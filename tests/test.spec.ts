import { test, expect } from '@playwright/test';
import { TestPage } from '../pages/test.page';

test.describe('test', () => {
  let testpage: TestPage;

  test.beforeEach(async ({ page }) => {
    testpage = new TestPage(page);
    await testpage.navigateTO();
  });

  test('should complete the checkout process and generate a PDF', async () => {
    await testpage.login(); 
    await testpage.addToCart();
    await testpage.checkout('John', 'Doe', '11300');
    await testpage.generatePdf();
    await testpage.backToProducts();
  });
});