import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutStepOnePage } from '../pages/checkout.step.one.page';
import { CheckoutStepTwoPage } from '../pages/checkout.step.two.page';
import { CheckoutCompletePage } from '../pages/checkout.complete.page';

test('Полный путь пользователя от входа до совершения покупки', async ({ page }) => {
    const loginPage  = new LoginPage(page);
    const inventoryPage  = new InventoryPage(page);
    const cartPage  = new CartPage(page);
    const checkoutStepOnePage  = new CheckoutStepOnePage(page);
    const checkoutStepTwoPage  = new CheckoutStepTwoPage(page);
    const checkoutCompletePage  = new CheckoutCompletePage(page);

    // открываем страницу и логинимся (1 и 2 шаг)
await loginPage.open();
await loginPage.login('standard_user', 'secret_sauce');

// проверяем, что открылась страница с товарами (виден заголовок Products) (шаг 3)
const pageTitle = await inventoryPage.getPageTitle();
await expect(pageTitle).toBe('Products');
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

// добавляем в корзину самый дорогой товар (шаг 4)
const firstItem = await inventoryPage.addItemToCart();

//переходим в корзину (шаг 5)
await inventoryPage.openCart();

// проверяем переход в корзину
await expect(page).toHaveURL('https://www.saucedemo.com/cart.html');

// проверяем наличие в корзине выбранного товара (шаг 6)
await expect(cartPage.cartList).toContainText(firstItem);

//начинаем оформление заказа (шаг 7)
await cartPage.goToCheckout();

//проверяем что перешли на страницу заполнения данных
await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');

//заполняем информацию о пользователе и нажимаем кнопку continue(шаг 8 и 9) 
await checkoutStepOnePage.fillUserInfo('Test', 'User', '12345');


//проверяем переход на страницу проверки заказа
await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');

//завершаем покупку (шаг 10)
await checkoutStepTwoPage.finishCheckout();

//проверяем переход на страницу завершения заказа
await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');

//проверям, что заказ успешно оформлен (шаг 11)
const completeMessage = await checkoutCompletePage.getCompletionMessage();
await expect(completeMessage).toBe('Thank you for your order!');

});





