const ink = '#49243a'
const red = '#e73039'
const cream = '#fff5d7'
const gold = '#ffca26'
const tau = Math.PI * 2

// A single vector decal keeps Bella legible at both poster and flight scale.
const bella = new Image()
bella.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 440">
<g stroke="#49243a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
<!-- Windblown scarf and flying helmet -->
<path fill="#ef3540" d="M302 173Q240 119 173 140T55 104L74 144L48 156
 Q110 191 174 172T298 200Z"/>
<path fill="#a32937" d="M284 173Q214 172 155 212L179 218L164 238L289 197Z"/>
<path fill="#8c432b" d="M274 214L257 160Q214 71 285 35Q372 -4 397 96
 L373 168L357 220Z"/>
<circle cx="268" cy="128" r="23" fill="#ffba76"/>
<path fill="#ffc18a" d="M278 100Q317 53 382 83Q411 171 346 180Q281 185 278 100Z"/>
<path fill="#713128" d="M270 115Q307 115 335 77L292 69Z"/>
<path fill="#ef3540" d="M252 169Q304 194 360 175L369 203Q306 232 249 196Z"/>
<path fill="#ffe4ac" d="M245 91L232 67L373 38L392 65Z"/>
<g fill="#61dced" stroke="#49243a">
<circle cx="307" cy="67" r="32"/><circle cx="371" cy="54" r="28"/>
</g>
<path stroke="white" stroke-width="9" d="M291 70L307 51M310 78L319 67M360 57L372 43"/>
<path fill="none" d="M310 119Q318 103 326 117M361 110Q369 96 376 110"/>
<path fill="#e95351" d="M330 137L362 132Q352 168 330 137Z"/>
<path stroke="#f88770" stroke-width="10" d="M302 137L312 135M377 127L382 125"/>
<!-- Undercarriage -->
<path stroke-width="14" d="M321 319L426 392L473 292"/>
<circle cx="426" cy="387" r="36" fill="#423047"/>
<circle cx="426" cy="387" r="18" fill="#ffc836"/>
<circle cx="121" cy="312" r="15" fill="#423047"/>
<!-- Fuselage -->
<path fill="#ef3540" d="M447 178Q503 151 542 207L537 302Q499 370 303 337
 L86 295Q49 293 42 201Q40 167 78 181L154 243L237 213Q368 253 408 186Z"/>
<path fill="#b51f36" stroke="none" d="M117 289Q425 351 532 271L521 312
 Q447 366 290 331Z"/>
<path fill="#fff4cf" stroke="none" d="M108 270L480 224L480 267L299 291Z"/>
<path fill="#ffcc29" d="M392 215L406 245L440 245L414 267L424 301L392 282
 L363 301L370 269L344 249L378 246Z"/>
<path fill="#fff4cf" d="M477 174Q451 260 481 335L529 316L541 191Z"/>
<path fill="#ef3540" d="M511 176Q488 232 516 323Q574 316 575 249T511 176Z"/>
<path fill="#ffbf27" d="M554 220Q616 244 559 272Z"/>
<path fill="#493044" d="M577 239Q550 102 583 111Q608 113 577 239
 M577 255Q555 384 583 377Q608 368 577 255"/>
<circle cx="580" cy="247" r="14" fill="#ffdb46"/>
<path fill="none" stroke="white" d="M611 153Q633 238 613 326M551 138Q533 167 536 191"/>
<!-- Wings -->
<path stroke-width="11" d="M185 151L209 305M224 149L254 297"/>
<path fill="#ef3540" d="M87 154Q78 134 122 130L227 126Q262 126 254 154
 Q247 172 104 167Z"/>
<path fill="#ef3540" d="M127 328Q104 304 138 296L308 290Q349 296 324 323
 Q290 344 127 328Z"/>
<path fill="#fff4cf" stroke="none" d="M146 298L165 330L194 331L177 297
 M119 134L132 165L156 165L143 132"/>
<path fill="#ef3540" d="M19 285Q5 269 35 265L124 260Q147 270 124 285Z"/>
<path stroke="#ff9981" d="M64 198L91 218M206 305L297 302M523 192L516 215"/>
</g></svg>`)

function shape(color, border, width = 3) {
  if (color) {
    ctx.fillStyle = color
    ctx.fill()
  }
  if (border) {
    ctx.strokeStyle = border
    ctx.lineWidth = width
    ctx.stroke()
  }
}

function box(x, y, w, h, r, color, border) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
  shape(color, border)
}

function oval(x, y, w, h, color, border, width) {
  ctx.beginPath()
  ctx.ellipse(x, y, w, h, 0, 0, tau)
  shape(color, border, width)
}

function poly(points, color, border, width) {
  ctx.beginPath()
  for (const [x, y] of points) ctx.lineTo(x, y)
  if (color) ctx.closePath()
  shape(color, border, width)
}

function star(x, y, r, color = gold, border = ink) {
  const points = []
  for (let i = 0; i < 10; i++) {
    const a = tau * i / 10
    const d = i % 2 ? r * .48 : r
    points.push([x + Math.sin(a) * d, y - Math.cos(a) * d])
  }
  poly(points, color, border)
}

function label(str, x, y, size, fill = ink, edge, w = 4, font = 'Arial') {
  ctx.font = '900 ' + size + 'px ' + font
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  if (edge) {
    ctx.lineWidth = w
    ctx.strokeStyle = edge
    ctx.strokeText(str, x, y)
  }
  ctx.fillStyle = fill
  ctx.fillText(str, x, y)
}

function tent(x, y, s) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(s, s)
  poly([[0,0],[0,-51]], null, ink)
  poly([[0,-51],[50,-40],[0,-28]], red)
  box(-124, 100, 248, 95, 0, cream)
  for (let i = -4; i < 4; i++) {
    const a = i * 35
    const color = i % 2 ? cream : red
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.quadraticCurveTo(a * .34, 78, a, 106)
    ctx.lineTo(a + 35, 106)
    ctx.quadraticCurveTo((a + 35) * .34, 78, 0, 0)
    shape(color)
    box(i * 31, 106, 31, 89, 0, color)
    oval(a + 17, 107, 18, 16, color, '#b55238')
  }
  poly([[-40,195],[0,124],[40,195]], ink)
  oval(0, 7, 9, 9, gold)
  ctx.restore()
}

function wheel(x, y, radius, time) {
  poly([[x-65,y+175],[x,y],[x+65,y+175]], null, '#b24943', 13)
  oval(x, y, radius, radius, null, cream, 8)
  oval(x, y, radius-12, radius-12, null, red, 4)
  for (let i = 0; i < 12; i++) {
    const a = i * tau / 12 + time * .32
    const u = x + radius * Math.cos(a)
    const v = y + radius * Math.sin(a)
    poly([[x,y],[u,v]], null, cream, 4)
    box(u-16, v-8, 32, 27, 9, i % 2 ? red : gold, ink)
    box(u-11, v-5, 22, 10, 4, cream)
  }
  star(x, y, 30)
}

function balloon(x, y, s, color) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(s, s)
  poly([[-26,24],[-10,60],[10,60],[26,24]], null, ink)
  oval(0, -6, 41, 47, color, ink)
  oval(0, -6, 25, 46, cream)
  oval(0, -6, 11, 46, color)
  box(-12, 51, 24, 17, 4, '#ed9332', ink)
  ctx.restore()
}

function burst(x, y, r, color) {
  for (let i = 0; i < 24; i++) {
    const a = tau * i / 24
    const dx = Math.cos(a) * r
    const dy = Math.sin(a) * r
    poly([[x+dx*.55,y+dy*.55],[x+dx,y+dy]], null, color, 5)
    oval(x+dx*1.15,y+dy*1.15,3,3,cream)
  }
}

function scenery(act, distance, time, poster) {
  const sky = ctx.createLinearGradient(0, 0, 0, 650)
  sky.addColorStop(0, ['#149fee','#ff9056','#7568dc'][act])
  sky.addColorStop(.76, ['#98eaff','#ffe599','#ff97af'][act])
  sky.addColorStop(1, cream)
  box(0,0,1280,720,0,sky)
  oval(1030,145,91,91,'#fff5ae60')
  oval(1030,145,73,73,'#fff7bb')
  if (act === 2) {
    for (let i = 0; i < 5; i++) {
      burst(118+i*270,160+i%2*191,55+65*((time+i*.4)%1),i%2 ? gold : cream)
    }
  }
  for (let i = 0; i < 8; i++) {
    const x = (i*347+16000-distance*.12)%1600-155
    const y = 124+i*153%405
    for (let j = -2; j <= 2; j++) {
      oval(x+j*51,y+j*j*7,67,56-j*j*8,'#fffdee')
    }
  }
  for (let i = 0; i < 16; i++) {
    const x = (i*104+16640-distance*.21)%1664-180
    oval(x,698,178,100+i*41%85,i%2 ? '#72c698' : '#56baaa')
  }
  const shift = distance*.34%1400
  for (const start of [-shift,1400-shift]) {
    wheel(start+1073,poster ? 575 : 676,129,time)
    tent(start+490,564,.89)
    tent(start+69,poster ? 480 : 554,1.25)
    tent(start+1218,poster ? 504 : 569,1.24)
    tent(start+698,poster ? 465 : 545,1.56)
  }
  for (let i = 0; i < 165; i++) {
    const x = (i*8+13200-distance*.65)%1320-15
    const y = 676+i*17%41
    oval(x,y+19,12,19,[red,cream,gold,'#409fc7'][i%4])
    oval(x,y,8,9,i%3 ? '#ffbc84' : '#975441',ink,2)
  }
  if (!poster) return
  balloon(626,114,.65,'#e63a48')
  balloon(83,250,.59,'#18adbe')
  // Festoon the two upper corners.
  for (const side of [0,1]) {
    const getX = i => side ? 1280-i*49 : i*49
    const getY = i => 51+13*i-3*i*i
    for (let i = 0; i < 8; i++) {
      const x = getX(i)
      const y = getY(i)
      poly([[x,y],[getX(i+.5),y+51],[getX(i+1),getY(i+1)]],
        [red,gold,cream,'#14bcb9'][i%4],ink,2)
    }
  }
}

function plane(x, y, scale, angle, spin = 0) {
  ctx.save()
  ctx.translate(x,y)
  ctx.rotate(angle)
  ctx.scale(scale,scale*Math.cos(spin))
  if (bella.naturalWidth) ctx.drawImage(bella,-320,-220,640,440)
  ctx.restore()
}

function poster() {
  scenery(0,0,0,true)
  plane(914,298,1.09,-.17)
  ctx.save()
  ctx.translate(320,246)
  ctx.rotate(-.065)
  function headline(text, y, size, fill) {
    const print = (dy, color, width) =>
      label(text,0,y+dy,size,fill,color,width,'Georgia,serif')
    print(9,ink,25)
    print(0,ink,24)
    print(0,cream,17)
    print(0,ink,4)
  }
  headline('Bella’s',-122,88,red)
  headline('BIG-TOP',-29,113,gold)
  headline('SKYSHOW',69,104,red)
  star(-177,-128,25)
  star(177,-128,25)
  ctx.restore()
  box(106,505,428,140,24,cream,ink)
  const tips = ['↑ ↓   /   W S   /   Drag to steer','Shift or Space to boost','R or double-tap to roll']
  tips.forEach((tip,i) => {
    star(140,536+i*39,12)
    label(tip,333,537+i*39,24)
  })
}
