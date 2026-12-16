import { catalog } from './catalog.ts'
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Serve only the OCR runtime files, with the names Tesseract requests.
function stageOCR() {
  const assets = [
    'tesseract.js/dist/worker.min.js',
    '@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz',
    ...['', 'simd-', 'relaxedsimd-'].map(mode =>
      `tesseract.js-core/tesseract-core-${mode}lstm.wasm.js`),
  ]
  mkdirSync('public/ocr', { recursive: true })
  for (const asset of assets) {
    copyFileSync(`node_modules/${asset}`, 'public/ocr/' + asset.split('/').pop())
  }
}

const https = process.env.PHONE_CERT && process.env.PHONE_KEY ? {
  cert: readFileSync(process.env.PHONE_CERT),
  key: readFileSync(process.env.PHONE_KEY),
} : undefined

export default defineConfig({
  plugins: [{ name: 'catalog', configureServer: catalog, configurePreviewServer: catalog }, react(), tailwindcss(), { name: 'stage-ocr', config: stageOCR }],
  preview: { https },
})
