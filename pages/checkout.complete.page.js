export class CheckoutCompletePage {
  
    constructor(page) {
    this.page = page;
    this.completeMessage = page.locator('[data-test="complete-header"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  async getCompletionMessage() {
    return await this.completeMessage.textContent();
  }

}