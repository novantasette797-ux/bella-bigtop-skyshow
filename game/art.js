window.SkyshowArt = (() => {
  const red = '#fc3956'
  const blue = '#225bc7'
  const gold = '#ffce38'
  const cream = '#fff8dc'
  const ink = '#292452'
  const colors = [red, gold, blue, '#18ceb4', '#ef73c1']
  const turn = Math.PI * 2

  function local(ctx, x, y, angle, draw) {
    ctx.save()
    try {
      ctx.translate(x, y)
      ctx.rotate(angle)
      draw()
    } finally {
      ctx.restore()
    }
  }

  function oval(ctx, x, y, rx, ry, color) {
    ctx.beginPath()
    ctx.ellipse(x, y, rx, ry, 0, 0, turn)
    ctx.fillStyle = color
    ctx.fill()
  }

  function shape(ctx, color, ...points) {
    ctx.beginPath()
    ctx.moveTo(points[0], points[1])
    for (let i = 2; i < points.length; i += 2) {
      ctx.lineTo(points[i], points[i + 1])
    }
    ctx.closePath()
    ctx.fillStyle = color
    ctx.fill()
  }

  function sky(ctx, width, height, time = 0) {
    local(ctx, 0, 0, 0, () => {
      const wash = ctx.createLinearGradient(0, 0, 0, height)
      wash.addColorStop(0, '#3284ef')
      wash.addColorStop(0.65, '#85e6ff')
      wash.addColorStop(1, '#ffe9ab')
      ctx.fillStyle = wash
      ctx.fillRect(0, 0, width, height)
      oval(ctx, width * 0.8, height * 0.18, 45, 45, cream)
      for (let i = 0; i < 8; i++) {
        const x = (i * 257 + time * 9) % (width + 180) - 90
        const y = height * (0.12 + (i * 0.27) % 0.55)
        oval(ctx, x, y, 72, 14, '#ffffffad')
        oval(ctx, x - 12, y - 12, 32, 22, '#ffffffad')
      }
    })
  }

  function tent(ctx, x, y, scale = 1, paint = red) {
    local(ctx, x, y, 0, () => {
      ctx.scale(scale, scale)
      ctx.fillStyle = ink
      ctx.fillRect(-2, -141, 4, 42)
      shape(ctx, gold, 0, -141, 40, -133, 0, -124)
      for (let i = 0; i < 9; i++) {
        const left = i * 16 - 72
        const stripe = i % 2 ? cream : paint
        ctx.fillStyle = stripe
        ctx.fillRect(left, -48, 16, 48)
        shape(ctx, stripe, left, -48, 0, -112, left + 16, -48)
        oval(ctx, left + 8, -48, 8, 8, stripe)
      }
      shape(ctx, ink, -22, 0, 0, -38, 22, 0)
    })
  }

  function tents(ctx, width, baseline) {
    for (let i = 0; i < width / 134 + 1; i++) {
      tent(ctx, i * 134, baseline, i % 2 ? 1.1 : 0.82, i % 2 ? red : blue)
    }
  }

  function ferrisWheel(ctx, x, y, radius = 75, time = 0) {
    local(ctx, x, y, 0, () => {
      ctx.scale(radius / 75, radius / 75)
      shape(ctx, blue, -42, 100, 0, -9, 42, 100, 30, 100, 0, 15, -30, 100)
      ctx.strokeStyle = ink
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.arc(0, 0, 75, 0, turn)
      ctx.stroke()
      for (let i = 0; i < 12; i++) {
        const angle = turn * i / 12 + time * 0.15
        const dx = Math.cos(angle) * 75
        const dy = Math.sin(angle) * 75
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(dx, dy)
        ctx.lineWidth = 2
        ctx.stroke()
        oval(ctx, dx, dy + 5, 11, 9, colors[i % colors.length])
        oval(ctx, dx, dy, 8, 4, cream)
      }
      oval(ctx, 0, 0, 12, 12, gold)
    })
  }

  function crowd(ctx, width, y, time = 0) {
    local(ctx, 0, y, 0, () => {
      for (let row = 0; row < 3; row++) {
        for (let i = 0; i <= width / 15; i++) {
          const x = i * 15 + row * 6
          const top = row * 14 + 3 * Math.sin(i + time * 5)
          const face = ['#ffcf91', '#a65539', '#e99161'][(i + row) % 3]
          oval(ctx, x, top + 12, 9, 10, colors[(i + row) % 5])
          oval(ctx, x, top, 6, 7, face)
          oval(ctx, x, top - 5, 7, 3, ink)
        }
      }
    })
  }

  function plane(ctx, x, y, angle = 0, scale = 1, paint = red, time = 0) {
    local(ctx, x, y, angle, () => {
      ctx.scale(scale, scale)
      shape(ctx, gold, -41, 1, -49, -21, -38, -21, -24, 0)
      shape(ctx, paint, -15, -9, -54, -15, -42, -21, -10, -14)
      oval(ctx, -6, -11, 11, 12, ink)
      oval(ctx, -2, -11, 8, 8, '#ffc28d')
      oval(ctx, 2, -14, 6, 4, blue)
      oval(ctx, 4, -15, 2, 1, cream)
      oval(ctx, -5, 2, 45, 12, paint)
      shape(ctx, cream, -44, 0, 32, -2, 32, 4)
      oval(ctx, 0, 10, 23, 6, gold)
      oval(ctx, 33, 1, 7, 12, ink)
      const blade = 3 + 21 * Math.abs(Math.cos(time * 32))
      oval(ctx, 42, 1, 3, blade, '#ffffffbc')
      oval(ctx, 42, 1, 5, 5, gold)
    })
  }

  function balloon(ctx, x, y, radius = 26, paint = red) {
    local(ctx, x, y, 0, () => {
      ctx.scale(radius / 26, radius / 26)
      ctx.strokeStyle = ink
      ctx.beginPath()
      ctx.moveTo(0, 28)
      ctx.bezierCurveTo(-14, 40, 14, 50, 0, 62)
      ctx.stroke()
      shape(ctx, paint, -5, 34, 0, 24, 5, 34)
      oval(ctx, 0, 0, 26, 30, paint)
      oval(ctx, -10, -13, 5, 8, '#ffffff99')
    })
  }

  function ring(ctx, x, y, radius = 40, paint = gold) {
    local(ctx, x, y, 0, () => {
      ctx.scale(0.55, 1)
      ctx.beginPath()
      ctx.arc(0, 0, radius, 0, turn)
      ctx.lineWidth = 10
      ctx.strokeStyle = ink
      ctx.stroke()
      ctx.lineWidth = 7
      ctx.strokeStyle = paint
      ctx.stroke()
      ctx.setLineDash([radius * turn / 24, radius * turn / 12])
      ctx.strokeStyle = cream
      ctx.stroke()
    })
  }

  function fireworks(ctx, x, y, progress = 0.5, paint = red) {
    const t = Math.max(0, Math.min(progress, 1))
    local(ctx, x, y + 48 * t * t, 0, () => {
      ctx.globalAlpha *= 1 - t * t
      ctx.lineCap = 'round'
      ctx.lineWidth = 3
      for (let i = 0; i < 32; i++) {
        const angle = turn * i / 32
        const distance = (i % 2 ? 75 : 120) * t * (2 - t)
        const dx = Math.cos(angle) * distance
        const dy = Math.sin(angle) * distance
        ctx.beginPath()
        ctx.moveTo(dx * 0.78, dy * 0.78)
        ctx.lineTo(dx, dy)
        ctx.strokeStyle = i % 2 ? gold : paint
        ctx.stroke()
        oval(ctx, dx, dy, 2, 2, cream)
      }
    })
  }

  return {
    sky,
    tent,
    tents,
    ferrisWheel,
    crowd,
    plane,
    balloon,
    ring,
    fireworks,
  }
})()

// Shared canvas primitives for the flight and title screens.
const cream = '#fff9df'
const gold = '#ffca24'
const ink = '#502239'
const red = '#ed253e'
const tau = Math.PI * 2
const mint = '#20b7ae'

function shape(fill, stroke, width = 4) {
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  if (fill) {
    ctx.fillStyle = fill
    ctx.fill()
  }
  if (stroke) {
    ctx.strokeStyle = stroke
    ctx.lineWidth = width
    ctx.stroke()
  }
}

function oval(x, y, rx, ry, ...paint) {
  ctx.beginPath()
  ctx.ellipse(x, y, rx, ry, 0, 0, tau)
  shape(...paint)
}

function box(x, y, w, h, radius, ...paint) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, radius)
  shape(...paint)
}

function poly(points, ...paint) {
  ctx.beginPath()
  for (const [x, y] of points) ctx.lineTo(x, y)
  if (paint[0]) ctx.closePath()
  shape(...paint)
}

function star(x, y, radius, fill = gold, edge = ink) {
  const points = []
  for (let i = 0; i < 10; i++) {
    const a = i * tau / 10
    const r = i % 2 ? radius * .49 : radius
    points.push([x + r * Math.sin(a), y - r * Math.cos(a)])
  }
  poly(points, fill, edge, Math.max(2, radius * .13))
}

function label(text, x, y, size, fill = ink, edge, width = 4, font = 'Arial,sans-serif') {
  ctx.font = '900 ' + size + 'px ' + font
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  if (edge) {
    ctx.lineJoin = 'round'
    ctx.lineWidth = width
    ctx.strokeStyle = edge
    ctx.strokeText(text, x, y)
  }
  ctx.fillStyle = fill
  ctx.fillText(text, x, y)
}

function burst(x, y, r, color) {
  for (let i = 0; i < 24; i++) {
    const a = tau * i / 24
    const length = i % 2 ? r * .72 : r
    const dx = length * Math.cos(a)
    const dy = length * Math.sin(a)
    poly([[x + dx * .5, y + dy * .5], [x + dx, y + dy]], null, color, 5)
    star(x + dx * 1.1, y + dy * 1.1, 8, color, cream)
  }
}

function balloon(x, y, scale, color) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)
  poly([[-25, 27], [-10, 61], [10, 61], [25, 27]], null, ink, 3)
  oval(0, -7, 41, 47, color, ink)
  oval(0, -7, 25, 46, cream)
  oval(0, -7, 11, 46, color)
  box(-13, 50, 26, 18, 4, '#eb9241', ink, 3)
  ctx.restore()
}

function wheel(x, y, r, time) {
  for (const sign of [-1, 1]) {
    poly([[x, y], [x + sign * r * .7, 740]], null, ink, 14)
    poly([[x, y], [x + sign * r * .7, 740]], null, red, 8)
  }
  oval(x, y, r, r, null, ink, 11)
  oval(x, y, r, r, null, cream, 7)
  for (let i = 0; i < 12; i++) {
    const a = tau * i / 12 + time * .32
    const u = x + r * Math.cos(a)
    const v = y + r * Math.sin(a)
    poly([[x, y], [u, v]], null, cream)
    box(u - 16, v - 13, 32, 26, 9, i % 2 ? red : gold, ink)
    box(u - 12, v - 10, 24, 10, 4, cream)
  }
  star(x, y, 30)
}

function tent(x, y, size) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(size, size)
  poly([[0, 0], [0, -75]], null, ink)
  poly([[0, -75], [65, -60], [0, -44]], red)
  for (let i = -4; i < 4; i++) {
    const l = i * 49
    const r = l + 49
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.quadraticCurveTo(l * .48, 123, l, 150)
    ctx.lineTo(l, 340)
    ctx.lineTo(r, 340)
    ctx.lineTo(r, 150)
    ctx.quadraticCurveTo(r * .48, 123, 0, 0)
    shape(i % 2 ? cream : red)
    oval(l + 24, 150, 25, 23, i % 2 ? cream : red, '#b43d38', 3)
  }
  poly([[-49, 300], [0, 163], [49, 300]], ink)
  oval(0, 0, 13, 13, gold)
  ctx.restore()
}

function scenery(act, distance, time, title) {
  const sky = ctx.createLinearGradient(0, 0, 0, 660)
  sky.addColorStop(0, ['#129fe9', '#fc9056', '#392579'][act])
  sky.addColorStop(1, ['#bcffff', '#fff1a4', '#fa79a0'][act])
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 1280, 720)
  oval(1030, 143, 91, 91, '#fffbc450')
  oval(1030, 143, 73, 73, '#fff8bc')
  if (act === 2) {
    for (let i = 0; i < 50; i++) {
      star(i * 313 % 1280, i * 137 % 480, 4 + Math.sin(time + i), cream, null)
    }
  }
  ctx.save()
  if (act === 2) ctx.globalAlpha = .35
  for (let i = 0; i < 7; i++) {
    const x = ((i * 257 - distance * .08) % 1800 + 1800) % 1800 - 200
    const y = 165 + i * 131 % 340
    for (let j = -2; j <= 2; j++) {
      oval(x + j * 55, y + Math.abs(j) * 17, 60, 55 - Math.abs(j) * 15, cream)
    }
  }
  ctx.restore()
  for (let i = 0; i < 9; i++) {
    const x = i * 210 - distance * .14 % 210
    oval(x, 675, 164, 149, '#51b6a3')
    oval(x - 80, 718, 172, 147, '#77c998')
  }
  const offset = distance * .34 % 620
  for (let i = -1; i < 3; i++) {
    const x = 70 + i * 620 - offset
    tent(x, (title ? 484 : 565) + 10 * Math.cos(i * 3), title ? 1.06 : .9)
  }
  wheel(title ? 1070 : 1080 - distance * .35 % 1500, title ? 574 : 682, 130, time)
  const shirts = [gold, red, mint, cream, ink, '#fa814e']
  for (let i = 0; i < 132; i++) {
    const x = i * 10 - distance % 20
    const y = 679 + i * 17 % 27 + 4 * Math.sin(i + time * 5)
    const skin = ['#ffcb92', '#b76c4d', '#ffe2b4'][i % 3]
    oval(x, y + 24, 10, 21, shirts[i % 6], ink, 1.5)
    oval(x, y, 8, 10, skin, ink, 1.5)
  }
}

const bella = new Image()
bella.src = 'data:image/svg+xml,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="220" viewBox="0 0 200 220">
 <g stroke="#502239" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">
  <path fill="#285387" d="M38 218Q40 137 100 135T171 218Z"/>
  <circle cx="38" cy="103" r="35" fill="#803c30"/>
  <circle cx="111" cy="86" r="79" fill="#73362f"/>
  <path fill="#ffc48b" d="M60 86Q91 84 128 39L182 82Q202 166 132 170
    Q80 172 68 129Q34 133 42 104Q45 94 60 97Z"/>
  <path fill="#ed253e" d="M39 148Q109 181 165 151L171 181Q92 204 38 172Z"/>
  <path fill="none" d="M103 100q8-18 18 0m32-6q8-17 16 0"/>
  <path fill="#ed5269" d="M123 120l32-4q-8 34-32 4Z"/>
  <path fill="#ff9580" stroke="none" d="M90 116h20v10H90zM168 106h13v9h-13z"/>
  <path fill="#ffcf42" d="M14 40L175 22V47L19 66Z"/>
  <g fill="#3dcfe4">
   <circle cx="95" cy="48" r="34"/>
   <circle cx="163" cy="35" r="30"/>
  </g>
  <path stroke="white" d="M78 57l19-26m-3 34l11-14m46-7l17-22"/>
 </g>
</svg>`)

function plane(x, y, scale, tilt, spin = 0) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(tilt)
  ctx.scale(scale, scale)
  const roll = Math.cos(spin)
  ctx.scale(1, Math.sign(roll) * (.23 + .77 * Math.abs(roll)))
  poly([[10, -88], [-185, -149], [-160, -110], [-190, -94], [0, -55]], red, ink, 6)
  if (bella.naturalWidth) ctx.drawImage(bella, -95, -239, 200, 220)
  poly([[24, 48], [98, 117], [141, 43]], ink)
  oval(107, 116, 39, 39, '#342136', ink, 6)
  oval(107, 116, 17, 17, gold)
  ctx.beginPath()
  ctx.moveTo(-268, 26)
  ctx.quadraticCurveTo(-306, -124, -227, -66)
  ctx.lineTo(-148, -10)
  ctx.quadraticCurveTo(-96, -69, -47, -58)
  ctx.quadraticCurveTo(29, -27, 101, -76)
  ctx.bezierCurveTo(308, -152, 322, 65, 150, 72)
  ctx.quadraticCurveTo(-258, 102, -268, 26)
  shape(red, ink, 7)
  ctx.save()
  ctx.clip()
  poly([[-275, 42], [213, 8], [214, -33], [-275, 13]], cream)
  poly([[173, -110], [164, 93], [209, 93], [207, -110]], cream, ink, 6)
  poly([[-259, 58], [220, 41], [195, 98], [-230, 100]], '#b71537')
  ctx.restore()
  star(82, -4, 50)
  for (const u of [-105, -53]) {
    poly([[u, 45], [u - 28, -114]], null, ink, 10)
  }
  box(-231, -142, 184, 42, 21, red, ink, 6)
  box(-211, 36, 225, 47, 24, red, ink, 6)
  box(-306, 8, 122, 22, 11, red, ink, 6)
  for (const v of [-139, 39]) {
    poly([[-196, v], [-171, v], [-155, v + 36], [-180, v + 36]], cream)
    box(-131, v + 6, 69, 6, 3, '#ff977a')
  }
  oval(271, -5, 17, 148, ink)
  poly([[247, -37], [296, -6], [247, 18]], gold, ink, 6)
  oval(275, -6, 14, 14, gold, ink, 6)
  ctx.restore()
}

function poster() {
  scenery(0, 0, 0, true)
  balloon(626, 115, .63, red)
  balloon(84, 239, .61, mint)
  const flags = [red, gold, cream, mint]
  for (const start of [-28, 909]) {
    const sag = i => 65 - 4 * (i - 4) ** 2
    for (let i = 0; i < 8; i++) {
      const x = start + 50 * i
      poly([[x, sag(i)], [x + 25, sag(i + .5) + 48], [x + 50, sag(i + 1)]],
        flags[i % 4], ink, 2)
    }
  }
  plane(918, 314, 1.03, -.18)
  star(135, 131, 23)
  star(490, 106, 24)
  ctx.save()
  ctx.translate(317, 217)
  ctx.rotate(-.062)
  function headline(text, y, size, color) {
    const font = 'Georgia,serif'
    ctx.save()
    ctx.font = '900 ' + size + 'px ' + font
    ctx.scale(Math.min(1, 527 / ctx.measureText(text).width), 1)
    label(text, 0, y + 10, size, ink, ink, 27, font)
    label(text, 0, y, size, color, ink, 24, font)
    label(text, 0, y, size, color, cream, 16, font)
    label(text, 0, y, size, color, ink, 5, font)
    ctx.restore()
  }
  headline('Bella’s', -90, 91, red)
  headline('BIG-TOP', 3, 108, gold)
  headline('SKYSHOW', 100, 101, red)
  ctx.restore()
  box(105, 505, 430, 140, 22, cream, ink)
  const hints = [
    '↑  ↓   /   W  S   /   Drag to steer',
    'Shift or Space to boost',
    'R or double-tap to roll'
  ]
  hints.forEach((hint, i) => {
    star(140, 536 + i * 39, 13)
    label(hint, 342, 536 + i * 39, 24)
  })
}
