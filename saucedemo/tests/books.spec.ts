import { test, expect } from '@playwright/test';

const BASE_URL = 'https://simple-books-api.glitch.me';

test('Get All Books', async ({ request }) => {

    const response = await request.get(`${BASE_URL}/books`);

    expect(response.status()).toBe(200);

    const books = await response.json();

    expect(books.length).toBeGreaterThan(0);

});