import { createWorker, OEM, PSM, type Worker } from 'tesseract.js'

let engine: Promise<Worker> | undefined

export function resetEngine() {
  void engine?.then(worker => worker.terminate()).catch(() => {})
  engine = undefined
}

function crop(frame: HTMLCanvasElement, x: number, y: number, width: number, height: number) {
  const strip = document.createElement('canvas')
  strip.width = width * 2
  strip.height = height * 2
  const context = strip.getContext('2d')!
  context.filter = 'grayscale(1) contrast(150%)'
  context.drawImage(frame, x, y, width, height, 0, 0, strip.width, strip.height)
  return strip
}

export async function readFrame(frame: HTMLCanvasElement) {
  const top = crop(frame, 50, 50, 570, 62)
  const bottom = crop(frame, 30, 974, 245, 58)
  engine ??= createWorker('eng', OEM.LSTM_ONLY, {
    workerPath: '/ocr/worker.min.js',
    workerBlobURL: false,
    corePath: '/ocr',
    langPath: '/ocr',
    errorHandler: console.error,
  })
  const worker = await engine
  await worker.setParameters({ tessedit_pageseg_mode: PSM.SINGLE_BLOCK })
  const title = (await worker.recognize(top)).data.text.trim()
  const footer = (await worker.recognize(bottom)).data.text.trim()
  return { title, footer }
}
