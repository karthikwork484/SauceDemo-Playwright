import { test, expect } from '@playwright/test';

test('Debug Simple Books API', async ({ request }) => {

    const auth = await request.post(
        'https://simple-books-api.glitch.me/api-clients',
        {
            data: {
                clientName: 'Playwright',
                clientEmail: `pw${Date.now()}@gmail.com`
            }
        }
    );

    expect(auth.status()).toBe(201);

    const token = (await auth.json()).accessToken;

    console.log('TOKEN:', token);

    const order = await request.post(
        'https://simple-books-api.glitch.me/orders',
        {
            headers: {
                authorization: `Bearer ${token}`
            },
            data: {
                bookId: 1,
                customerName: 'Karthick'
            }
        }
    );

    console.log('Request Headers:', {
        authorization: `Bearer ${token}`
    });

    console.log('STATUS:', order.status());
    console.log('BODY:', await order.text());

});