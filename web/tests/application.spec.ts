import { expect, test } from '@playwright/test'

const appUrl = process.env.APP_URL ?? 'http://127.0.0.1:8080'
test('the application serves the inventory interface', async ({ page }) => {
  await page.goto(appUrl)
  await expect(page.getByRole('heading', { name: 'MTG Inventory' })).toBeVisible()
})

test('the API can read the migrated SQL database', async ({ request }) => {
  const response = await request.get(`${appUrl}/api/health`)
  expect(response.status()).toBe(200)
  expect(await response.json()).toEqual({ status: 'ready' })
})
