class ProductsPage {
  constructor(page) {
    this.page = page;
    this.addToCartButton = 'button[data-test^="add-to-cart"]';
    this.cartIcon = '.shopping_cart_link';
  }

  async addFirstProductToCart() {
    await this.page.click(this.addToCartButton);
  }

  async goToCart() {
    await this.page.click(this.cartIcon);
  }
}

module.exports = ProductsPage;
