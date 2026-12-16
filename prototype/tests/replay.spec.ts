import { expect, test } from '@playwright/test'

test('replays a clear frame with local OCR and keeps it out of the physical trial', async ({ page }) => {
  const requests: string[] = []
  page.on('request', request => {
    if (!request.url().startsWith('http://127.0.0.1:4173/') || request.method() !== 'GET') {
      requests.push(request.url())
    }
  })
  await page.goto('/')
  await page.getByRole('button', { name: 'Run sample' }).click()
  const result = page.getByRole('status')
  await expect(result).toContainText('Accepted', { timeout: 20000 })
  await expect(result).toContainText('Sol Ring')
  await expect(result).toContainText('CMM · #410 · EN')
  await expect(page.getByText('0 attempts')).toBeVisible()
  expect(requests).toEqual([])
})

test('a phone-sized replay distinguishes missing printing details from an unreadable frame', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  const result = page.getByRole('status')
  await page.getByRole('button', { name: 'Name only' }).click({ timeout: 3000 })
  await page.getByRole('button', { name: 'Run sample' }).click()
  await expect(result).toContainText('Needs review', { timeout: 20000 })
  await expect(result).toContainText('Sol Ring')
  await expect(result).not.toContainText('CMM')
  await page.getByRole('button', { name: 'Unreadable' }).click()
  await page.getByRole('button', { name: 'Run sample' }).click()
  await expect(result).toContainText('Unreadable', { timeout: 20000 })
  await expect(result).not.toContainText('Sol Ring')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375)
})
