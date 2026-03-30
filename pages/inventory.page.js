export class InventoryPage {
  
    constructor(page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="title"]');
    this.cartIcon = page.locator('[data-test="shopping-cart-link"]');
    this.itemList = page.locator('[data-test="inventory-list"]')
    this.sortContainer = page.locator('[data-test="product-sort-container"]');
    this.addToCartButton = page.locator('[data-test^="add-to-cart"]');
    this.itemName = page.locator('[data-test="inventory-item-name"]');
  }

  async addItemToCart() {
    await this.sortContainer.selectOption("hilo");
    const itemName = await this.itemName.first().textContent();
    await this.addToCartButton.first().click();
    return itemName;
  }

  async openCart() {
    await this.cartIcon.click();
  }

  async getPageTitle() {
    return await this.pageTitle.textContent();
  }
}
