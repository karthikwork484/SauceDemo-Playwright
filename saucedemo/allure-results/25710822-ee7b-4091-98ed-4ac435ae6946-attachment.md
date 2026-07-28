# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: orders.spec.ts >> Update Order
- Location: tests\orders.spec.ts:44:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 204
Received: 404
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | const BASE_URL = 'https://simple-books-api.glitch.me';
  4  | 
  5  | let token = '';
  6  | let orderId = '';
  7  | 
  8  | test('Create Token', async ({ request }) => {
  9  | 
  10 |     const response = await request.post(`${BASE_URL}/api-clients`, {
  11 | 
  12 |         data: {
  13 |             clientName: 'Playwright',
  14 |             clientEmail: `test${Date.now()}@mail.com`
  15 |         }
  16 | 
  17 |     });
  18 | 
  19 |     token = (await response.json()).accessToken;
  20 | 
  21 | });
  22 | 
  23 | test('Create Order', async ({ request }) => {
  24 | 
  25 |     const response = await request.post(`${BASE_URL}/orders`, {
  26 | 
  27 |         headers: {
  28 |             Authorization: `Bearer ${token}`
  29 |         },
  30 | 
  31 |         data: {
  32 |             bookId: 1,
  33 |             customerName: 'Sathish'
  34 |         }
  35 | 
  36 |     });
  37 | 
  38 |     expect(response.status()).toBe(201);
  39 | 
  40 |     orderId = (await response.json()).orderId;
  41 | 
  42 | });
  43 | 
  44 | test('Update Order', async ({ request }) => {
  45 | 
  46 |     const response = await request.patch(`${BASE_URL}/orders/${orderId}`, {
  47 | 
  48 |         headers: {
  49 |             Authorization: `Bearer ${token}`
  50 |         },
  51 | 
  52 |         data: {
  53 |             customerName: 'Sathish Updated'
  54 |         }
  55 | 
  56 |     });
  57 | 
> 58 |     expect(response.status()).toBe(204);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  59 | 
  60 | });
  61 | 
  62 | test('Delete Order', async ({ request }) => {
  63 | 
  64 |     const response = await request.delete(`${BASE_URL}/orders/${orderId}`, {
  65 | 
  66 |         headers: {
  67 |             Authorization: `Bearer ${token}`
  68 |         }
  69 | 
  70 |     });
  71 | 
  72 |     expect(response.status()).toBe(204);
  73 | 
  74 | });
```