const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://www.gls-pakete.de/en/private-customers/parcel-shipping/parcel-configuration';

async function fillRecipientForm(page, { firstName, lastName, street, houseNumber, postcode, city, email = '' }) {
await page.getByTestId('recipientForm_firstName').fill(firstName);
await page.getByTestId('recipientForm_lastName').fill(lastName);
await page.getByTestId('recipientForm_street').fill(street);
await page.getByTestId('recipientForm_houseNumber').fill(houseNumber);
await page.getByTestId('recipientForm_postcode').fill(postcode);
await page.getByTestId('recipientForm_city').fill(city);
if (email) await page.getByTestId('recipientForm_email').fill(email);
}

test('TC-01 | happy path - valid German parcel added to cart', async ({ page }) => {
await page.goto(BASE_URL);

await page.getByRole('radio', { name: /Medium parcel/ }).check();

await fillRecipientForm(page, {
firstName: 'Anna',
lastName: 'Müller',
street: 'Hauptstrasse',
houseNumber: '12',
postcode: '10115',
city: 'Berlin',
});

await page.getByTestId('addToCartButton').click();

await expect(page.getByRole('heading', { name: /Cart \(1 parcel\)/ })).toBeVisible();
await expect(page.getByText('€6.89')).toBeVisible();
});

test('TC-02 | invalid postcode is rejected', async ({ page }) => {
await page.goto(BASE_URL);

await fillRecipientForm(page, {
firstName: 'Test',
lastName: 'User',
street: 'Teststrasse',
houseNumber: '1',
postcode: '00000', // does not exist in Germany
city: 'Berlin',
});

await page.getByTestId('addToCartButton').click();

await expect(page.getByText(/invalid postcode/i)).toBeVisible();
await expect(page.getByRole('heading', { name: /Cart \(1 parcel\)/ })).not.toBeVisible();
});


test('TC-03 | invalid house number is rejected', async ({ page }) => {
await page.goto(BASE_URL);

await fillRecipientForm(page, {
firstName: 'Test',
lastName: 'User',
street: 'Teststrasse',
houseNumber: 'abc', // not a valid house number
postcode: '10115',
city: 'Berlin',
});

await page.getByTestId('addToCartButton').click();

await expect(page.getByText(/invalid house number/i)).toBeVisible();
await expect(page.getByRole('heading', { name: /Cart \(1 parcel\)/ })).not.toBeVisible();
});


test('TC-05 | price updates on country change', async ({ page }) => {
await page.goto(BASE_URL);

await expect(page.getByRole('radio', { name: /Recipient Address €6.89/ })).toBeVisible();

const countryInput = page.getByRole('combobox', { name: /Destination country/ });
await countryInput.click();
await countryInput.fill('France');
await page.getByRole('option', { name: 'France' }).click();

await expect(page.getByText('€16.00')).toBeVisible();

await countryInput.click();
await countryInput.fill('Germany');
await page.getByRole('option', { name: 'Germany' }).click();

await expect(page.getByRole('radio', { name: /Recipient Address €6.89/ })).toBeVisible();
});

test('TC-08 | required fields flagged on empty submit', async ({ page }) => {
await page.goto(BASE_URL);

await page.getByTestId('addToCartButton').click();

await expect(page.getByText('First Name is required')).toBeVisible();
await expect(page.getByText('Last Name is required')).toBeVisible();
await expect(page.getByText('Street is required')).toBeVisible();
await expect(page.getByText('House number is required')).toBeVisible();
await expect(page.getByText('Postcode is required')).toBeVisible();
await expect(page.getByText('City is required')).toBeVisible();
});

test('TC-09 | invalid email format is rejected', async ({ page }) => {
await page.goto(BASE_URL);

await fillRecipientForm(page, {
firstName: 'Test',
lastName: 'User',
street: 'Teststrasse',
houseNumber: '1',
postcode: '10115',
city: 'Berlin',
email: 'notanemail',
});

await page.getByTestId('addToCartButton').click();

await expect(page.getByText('Invalid Email Address')).toBeVisible();
});



test('TC-13 | Buy now is disabled before payment method is selected', async ({ page }) => {
await page.goto(BASE_URL);

await fillRecipientForm(page, {
firstName: 'Anna',
lastName: 'Müller',
street: 'Hauptstrasse',
houseNumber: '12',
postcode: '10115',
city: 'Berlin',
});

await page.getByTestId('addToCartButton').click();
await page.getByRole('button', { name: /To check out/ }).click();

await expect(page.getByRole('button', { name: /Buy now/ })).toBeDisabled();
});
