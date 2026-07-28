import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

const BASE_URL = process.env.API_URL || 'https://simple-books-api.glitch.me';

test.describe('Simple Books Orders API', () => {

    let token: string;
    let orderId: string;

    test.beforeAll(async ({ request }) => {

        // Get available books
        const booksResponse = await request.get(`${BASE_URL}/books`);
        expect(booksResponse.status()).toBe(200);

        const books = await booksResponse.json();
        console.log("Available Books:", books);

        const availableBook = books.find((book: any) => book.available === true);

        expect(availableBook).toBeTruthy();

        // Generate Token
        const authResponse = await request.post(`${BASE_URL}/api-clients`, {
            data: {
                clientName: "Playwright Framework",
                clientEmail: `pw${Date.now()}@gmail.com`
            }
        });

        expect(authResponse.status()).toBe(201);

        const authBody = await authResponse.json();

        token = authBody.accessToken;

        console.log("Token:", token);

        expect(token).toBeTruthy();

        // Create Order
        const createOrderResponse = await request.post(`${BASE_URL}/orders`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            data: {
                bookId: availableBook.id,
                customerName: "Sathish"
            }
        });

        console.log({
            Authorization: `Bearer ${token}`
        });
        console.log("Create Order Status:", createOrderResponse.status());
        console.log("Create Order Response:", await createOrderResponse.text());

        expect(createOrderResponse.status()).toBe(201);

        const orderBody = await createOrderResponse.json();

        orderId = orderBody.orderId;

        console.log("Order Id:", orderId);

        expect(orderId).toBeTruthy();

    });

    test('Get Orders', async ({ request }) => {

        const response = await request.get(`${BASE_URL}/orders`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        expect(response.status()).toBe(200);

    });

    test('Update Order', async ({ request }) => {

        const response = await request.patch(`${BASE_URL}/orders/${orderId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            data: {
                customerName: "Updated Sathish"
            }
        });

        expect(response.status()).toBe(204);

    });

    test('Delete Order', async ({ request }) => {

        const response = await request.delete(`${BASE_URL}/orders/${orderId}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        expect(response.status()).toBe(204);

    });

});