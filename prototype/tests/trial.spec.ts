import { expect, test } from '@playwright/test'

test.use({
  permissions: ['camera'],
  launchOptions: { args: ['--use-fake-device-for-media-stream'] },
})

test('the trial log preserves an unresolved webcam attempt across reload and export', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Start camera' }).click({ timeout: 3000 })
  await page.getByLabel('Expected printing').selectOption({ label: 'Sol Ring · C21 · #263 · EN' })
  await page.getByRole('button', { name: 'Scan card' }).click()
  await expect(page.getByRole('status')).toContainText('Unreadable', { timeout: 20000 })
  await page.reload()
  await expect(page.getByText('1 attempt', { exact: true })).toBeVisible()
  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Export JSON' }).click()
  const stream = await (await download).createReadStream()
  let json = ''
  for await (const chunk of stream) json += chunk
  expect(JSON.parse(json)).toEqual([expect.objectContaining({
    expected: { name: 'Sol Ring', set: 'c21', collector_number: '263', lang: 'en' },
    observed: { name: null, candidate: null, state: 'unreadable' },
    elapsedMs: expect.any(Number),
  })])

  // Pause worker startup on the second scan to exercise the in-flight log.
  const workerRequest = page.waitForRequest('**/ocr/worker.min.js')
  await page.route('**/ocr/worker.min.js', () => {})
  await page.getByRole('button', { name: 'Start camera' }).click()
  await page.getByLabel('Expected printing').selectOption({ label: 'Sol Ring · C21 · #263 · EN' })
  await page.getByRole('button', { name: 'Scan card' }).click()
  await workerRequest
  await expect(page.getByRole('button', { name: 'Export JSON' })).toBeDisabled()
  await expect(page.getByRole('button', { name: 'Clear trial log' })).toBeDisabled()
})
