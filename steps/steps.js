const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const assert = require('assert');

const LoginPage = require('../pages/loginPage');
const ProductsPage = require('../pages/productsPage');
const CartPage = require('../pages/cartPage');
const CheckoutPage = require('../pages/checkoutPage');

let browser;
let context;
let page;
let loginPage;
let productsPage;
let cartPage;
let checkoutPage;

Before(async () => {
  browser = await chromium.launch({ headless: true });
  context = await browser.newContext();
  page = await context.newPage();

  loginPage = new LoginPage(page);
  productsPage = new ProductsPage(page);
  cartPage = new CartPage(page);
  checkoutPage = new CheckoutPage(page);
});

After(async () => {
  await browser.close();
});

Given('que estoy en la página de login', async () => {
  await loginPage.goto();
});

When('ingreso el usuario {string} y la contraseña {string}', async (username, password) => {
  await loginPage.login(username, password);
});

Then('debería iniciar sesión correctamente', async () => {
  assert.strictEqual(page.url().includes('/inventory.html'), true);
});

Then('debería ver un mensaje de error de inicio de sesión', async () => {
  const error = await loginPage.getErrorMessage();
  assert.ok(error.includes('Epic sadface'));
});

Then('no debería poder acceder a la página de productos', async () => {
   assert.strictEqual(page.url().includes('/inventory.html'), false);
});

Given('que estoy logueado como {string} con contraseña {string}', async (username, password) => {
  await loginPage.goto();
  await loginPage.login(username, password);
  assert.strictEqual(page.url().includes('/inventory.html'), true);
});

When('agrego un producto al carrito', async () => {
  await productsPage.addFirstProductToCart();
});

Then('debería ver el icono del carrito con el número {string}', async (expectedCount) => {
  const countText = await page.textContent('.shopping_cart_badge');
  assert.strictEqual(countText, expectedCount);
});

When('voy al carrito de compras', async () => {
  await productsPage.goToCart();
});

Then('debería ver el producto en el carrito', async () => {
  const count = await cartPage.getCartItemsCount();
  assert.strictEqual(count, 1);
});

When('completo la compra con los datos {string}, {string}, {string}', async (firstName, lastName, postalCode) => {
  await cartPage.checkout();
  await checkoutPage.fillCheckoutInformation(firstName, lastName, postalCode);
  await checkoutPage.finishPurchase();
});

Then('debería ver la confirmación de compra', async () => {
  const confirmation = await checkoutPage.getConfirmationText();
  console.log('Texto de confirmación recibido:', confirmation);
  assert.strictEqual(confirmation.toUpperCase(), 'THANK YOU FOR YOUR ORDER!');
});
