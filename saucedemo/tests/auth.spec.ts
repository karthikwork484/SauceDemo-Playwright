import { test, expect } from '@playwright/test';

const BASE_URL = 'https://simple-books-api.glitch.me';

let token = '';

test('Generate API Token', async ({ request }) => {

    const response = await request.post(`${BASE_URL}/api-clients`, {

        data: {
            clientName: 'Playwright Framework',
            clientEmail: `pw${Date.now()}@mail.com`
        }

    });

    expect(response.status()).toBe(201);

    const body = await response.json();

    token = body.accessToken;

    expect(token).toBeTruthy();

});