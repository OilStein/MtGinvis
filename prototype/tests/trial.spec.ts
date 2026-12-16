import { expect, test } from '@playwright/test'

test.use({
  permissions: ['camera'],
  launchOptions: { args: ['--use-fake-device-for-media-stream'] },
})

test('the trial log preserves an unresolved webcam attempt across reload and export', async ({ page }) => {
  await page.route("**/catalog?info=1", route => route.fulfill({ body: "null", contentType: "application/json" }))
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

test('full trial saves before correction, resumes and verifies a localized answer', async ({ page, request }) => {
  const info = await (await request.get('/catalog?info=1')).json()
  if (!info) {
    await page.route('**/catalog?*', route => {
      const params = new URL(route.request().url()).searchParams
      const result = params.has('info') ? { total: 1, updated: 'fixture' } :
        params.get('title') === 'Sonnen' ? [{ id: 'test', name: 'Sol Ring', printed_name: 'Sonnenring',
          set: 'cmm', collector_number: '410', lang: 'de' }] : []
      return route.fulfill({ json: result })
    })
  }
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Start camera' }).click()
  await expect(page.getByRole('combobox', { name: 'Camera' })).toBeVisible()
  await page.getByRole('button', { name: 'Scan card' }).click()
  await expect(page.getByText('Verify this scan')).toBeVisible({ timeout: 20000 })
  await expect(page.getByRole('button', { name: 'Scan card' })).toBeDisabled()
  await page.reload()
  await page.getByLabel('Set code').fill('cmm')
  await page.getByLabel('Number').fill('410')
  await page.getByLabel('Name or face').fill('Sonnen')
  await page.getByRole('button', { name: /Sonnenring.*CMM/ }).click()
  await expect(page.getByText('1 / 100 verified')).toBeVisible()
  await expect(page.getByText('Names 0/1')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375)
  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Export JSON' }).click()
  const stream = await (await download).createReadStream()
  let json = ''
  for await (const chunk of stream) json += chunk
  expect(JSON.parse(json)).toMatchObject([{
    expected: { name: 'Sol Ring', lang: 'de', set: 'cmm' },
    observed: { state: 'unreadable', candidate: null }, catalogDate: expect.any(String),
  }])
})

test('confirming a clear live frame uses the imported catalog and keeps practice separate', async ({ page, request }) => {
  test.skip(!(await (await request.get('/catalog?info=1')).json()), 'Requires npm run catalog')
  await page.goto('/')
  await page.evaluate(() => {
    navigator.mediaDevices.getUserMedia = async () => {
      const canvas = document.querySelector('canvas')!
      const stream = canvas.captureStream(10)
      const context = canvas.getContext('2d')!
      window.setInterval(() => context.fillRect(0, 0, 1, 1), 100)
      return stream
    }
  })
  await page.getByRole('button', { name: 'Start camera' }).click()
  const practice = page.getByRole('checkbox')
  await practice.check()
  const scan = page.getByRole('button', { name: 'Scan card' })
  await scan.click()
  await expect(page.getByRole('status')).toContainText('Accepted', { timeout: 20000 })
  await expect(page.getByText('0 attempts')).toBeVisible()
  await practice.uncheck()
  await scan.click()
  await page.getByRole('button', { name: 'Correct', exact: true }).click({ timeout: 5000 })
  await expect(page.getByText('Printings 1/1')).toBeVisible()
  await expect(page.getByText('Wrong accepts 0')).toBeVisible()
})
