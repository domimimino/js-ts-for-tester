export const BASE_URL = process.env.BASE_URL ?? 'https://crm.anhtester.com';
export const EXPECTED_TITLE = 'CRM - Anh Tester Demo - Login';
export function buildUrl(path) {
    return `${BASE_URL}${path}`;
}
