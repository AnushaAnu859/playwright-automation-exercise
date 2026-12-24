import { APIRequestContext, expect } from '@playwright/test';

export type TestAccount = { name: string; email: string; password: string };

export function newTestAccount(): TestAccount {
  return {
    name: 'Playwright QA',
    email: 'qa.playwright.' + Date.now() + '.' + Math.random().toString(36).slice(2) + '@example.com',
    password: 'PracticeTest123!',
  };
}

export async function createAccount(request: APIRequestContext, account: TestAccount) {
  const response = await request.post('https://automationexercise.com/api/createAccount', {
    form: {
      name: account.name,
      email: account.email,
      password: account.password,
      title: 'Mrs',
      birth_date: '1',
      birth_month: 'January',
      birth_year: '1995',
      firstname: 'Playwright',
      lastname: 'QA',
      company: 'Practice',
      address1: '123 Test Street',
      address2: '',
      country: 'India',
      zipcode: '560001',
      state: 'Karnataka',
      city: 'Bangalore',
      mobile_number: '9999999999',
    },
  });
  expect(response.ok()).toBeTruthy();
  expect((await response.json()).responseCode).toBe(201);
}

export async function deleteAccount(request: APIRequestContext, account: TestAccount) {
  const response = await request.delete('https://automationexercise.com/api/deleteAccount', {
    form: { email: account.email, password: account.password },
  });
  expect(response.ok()).toBeTruthy();
  expect((await response.json()).responseCode).toBe(200);
}
