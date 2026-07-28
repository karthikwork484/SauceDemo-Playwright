import { APIRequestContext, expect } from '@playwright/test'

export class APIHelper {

    constructor(private request: APIRequestContext) {}

    async get(url: string) {
        const response = await this.request.get(url);
        expect(response.ok()).toBeTruthy();
        return response;
    }

    async post(url: string, body: any, headers = {}) {
        const response = await this.request.post(url, {
            data: body,
            headers
        });
        expect(response.ok()).toBeTruthy();
        return response;
    }

    async patch(url: string, body: any, headers = {}) {
        const response = await this.request.patch(url, {
            data: body,
            headers
        });
        expect(response.ok()).toBeTruthy();
        return response;
    }

    async delete(url: string, headers = {}) {
        const response = await this.request.delete(url, {
            headers
        });
        expect(response.ok()).toBeTruthy();
        return response;
    }
}