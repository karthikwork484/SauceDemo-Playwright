# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: orders.spec.ts >> Simple Books Orders API >> Update Order
- Location: tests\orders.spec.ts:82:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 401
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | import dotenv from 'dotenv';
  3   | 
  4   | dotenv.config();
  5   | 
  6   | const BASE_URL = process.env.API_URL || 'https://simple-books-api.glitch.me';
  7   | 
  8   | test.describe('Simple Books Orders API', () => {
  9   | 
  10  |     let token: string;
  11  |     let orderId: string;
  12  | 
  13  |     test.beforeAll(async ({ request }) => {
  14  | 
  15  |         // Get available books
  16  |         const booksResponse = await request.get(`${BASE_URL}/books`);
  17  |         expect(booksResponse.status()).toBe(200);
  18  | 
  19  |         const books = await booksResponse.json();
  20  |         console.log("Available Books:", books);
  21  | 
  22  |         const availableBook = books.find((book: any) => book.available === true);
  23  | 
  24  |         expect(availableBook).toBeTruthy();
  25  | 
  26  |         // Generate Token
  27  |         const authResponse = await request.post(`${BASE_URL}/api-clients`, {
  28  |             data: {
  29  |                 clientName: "Playwright Framework",
  30  |                 clientEmail: `pw${Date.now()}@gmail.com`
  31  |             }
  32  |         });
  33  | 
  34  |         expect(authResponse.status()).toBe(201);
  35  | 
  36  |         const authBody = await authResponse.json();
  37  | 
  38  |         token = authBody.accessToken;
  39  | 
  40  |         console.log("Token:", token);
  41  | 
  42  |         expect(token).toBeTruthy();
  43  | 
  44  |         // Create Order
  45  |         const createOrderResponse = await request.post(`${BASE_URL}/orders`, {
  46  |             headers: {
  47  |                 Authorization: `Bearer ${token}`
  48  |             },
  49  |             data: {
  50  |                 bookId: availableBook.id,
  51  |                 customerName: "Sathish"
  52  |             }
  53  |         });
  54  | 
  55  |         console.log("Create Order Status:", createOrderResponse.status());
  56  |         console.log("Create Order Response:", await createOrderResponse.text());
  57  | 
> 58  |         expect(createOrderResponse.status()).toBe(201);
      |                                              ^ Error: expect(received).toBe(expected) // Object.is equality
  59  | 
  60  |         const orderBody = await createOrderResponse.json();
  61  | 
  62  |         orderId = orderBody.orderId;
  63  | 
  64  |         console.log("Order Id:", orderId);
  65  | 
  66  |         expect(orderId).toBeTruthy();
  67  | 
  68  |     });
  69  | 
  70  |     test('Get Orders', async ({ request }) => {
  71  | 
  72  |         const response = await request.get(`${BASE_URL}/orders`, {
  73  |             headers: {
  74  |                 Authorization: `Bearer ${token}`
  75  |             }
  76  |         });
  77  | 
  78  |         expect(response.status()).toBe(200);
  79  | 
  80  |     });
  81  | 
  82  |     test('Update Order', async ({ request }) => {
  83  | 
  84  |         const response = await request.patch(`${BASE_URL}/orders/${orderId}`, {
  85  |             headers: {
  86  |                 Authorization: `Bearer ${token}`
  87  |             },
  88  |             data: {
  89  |                 customerName: "Updated Sathish"
  90  |             }
  91  |         });
  92  | 
  93  |         expect(response.status()).toBe(204);
  94  | 
  95  |     });
  96  | 
  97  |     test('Delete Order', async ({ request }) => {
  98  | 
  99  |         const response = await request.delete(`${BASE_URL}/orders/${orderId}`, {
  100 |             headers: {
  101 |                 Authorization: `Bearer ${token}`
  102 |             }
  103 |         });
  104 | 
  105 |         expect(response.status()).toBe(204);
  106 | 
  107 |     });
  108 | 
  109 | });
```