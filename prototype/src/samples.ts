export const samples = ['Clear', 'Name only', 'Unreadable'] as const
export type Sample = typeof samples[number]

// Synthetic frames use the same title and footer regions as camera captures.
export function drawSample(canvas: HTMLCanvasElement, sample: Sample) {
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#100f18'
  ctx.fillRect(0, 0, 750, 1050)
  ctx.fillStyle = '#f6e8cd'
  ctx.fillRect(32, 32, 686, 100)
  ctx.fillStyle = '#18131c'
  ctx.font = 'bold 56px Georgia, serif'
  if (sample !== 'Unreadable') {
    ctx.fillText('Sol Ring', 58, 99)
    ctx.fillText('1', 654, 99)
  }
  if (sample === 'Clear') {
    ctx.fillStyle = 'white'
    ctx.font = 'bold 26px Arial, sans-serif'
    ctx.fillText('U 0410', 43, 999)
    ctx.fillText('CMM EN', 43, 1027)
  }

  // Original eclipse illustration. Keep every replay deterministic.
  ctx.save()
  ctx.beginPath()
  ctx.rect(32, 140, 686, 798)
  ctx.clip()
  const sky = ctx.createLinearGradient(0, 140, 0, 920)
  ;['#161132', '#523790', '#ed9377', '#ffda86', '#2c1a47'].forEach((color, i) =>
    sky.addColorStop(i / 4, color))
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 750, 950)

  let seed = 12
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  ctx.fillStyle = '#fff5dc'
  for (let i = 0; i < 430; i++) {
    const size = random() * 3
    ctx.fillRect(random() * 750, random() * 600, size, size)
  }
  ctx.translate(375, 468)
  ctx.strokeStyle = '#ffdb91'
  for (const radius of [160, 174, 218, 227, 290]) {
    ctx.beginPath()
    ctx.arc(0, 0, radius, 0, Math.PI * 2)
    ctx.stroke()
  }
  ctx.fillStyle = '#211836'
  ctx.shadowColor = '#ffae45'
  ctx.shadowBlur = 55
  ctx.lineWidth = 18
  ctx.strokeStyle = '#fff1aa'
  ctx.beginPath()
  ctx.arc(0, 0, 148, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.shadowBlur = 0
  ctx.fillStyle = '#ffe4a6'
  ctx.fill(new Path2D('M0 -70 L9 -9 L48 0 L9 9 L0 70 L-9 9 L-48 0 L-9 -9 Z'))
  for (const [index, color] of ['#ad5976', '#623969', '#362251', '#170f29'].entries()) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(-375, 500)
    for (let x = -375; x <= 375; x += 15) {
      ctx.lineTo(x, 245 + index * 64 - Math.abs(x) * 0.53 + 40 * Math.sin(x / 47 + index) + random() * 38)
    }
    ctx.lineTo(375, 500)
    ctx.fill()
  }
  ctx.restore()
}
