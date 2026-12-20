const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const play = document.querySelector('#play-btn')
const rematch = document.querySelector('#rematch-btn')
const voices = window.SkyshowVoices
const state = window.gameState = { phase: 'title', score: 0 }
const keys = new Set()
const px = 250

const sound = document.querySelector('#sound')
let audio, motor, volume, muted = false
let frozen = false
let target = null
let previousTap = -1000
let lastTime = performance.now()
const acts = voices.acts

function wake() {
  if (!window.AudioContext) return
  if (!audio) {
    audio = new AudioContext()
    motor = audio.createOscillator()
    volume = audio.createGain()
    volume.gain.value = 0
    motor.type = 'triangle'
    motor.connect(volume).connect(audio.destination)
    motor.start()
  }
  audio.resume()
}

play.onclick = rematch.onclick = start
sound.onclick = toggle
window.addEventListener('keydown', e => {
  if (['Space','ArrowUp','ArrowDown'].includes(e.code)) e.preventDefault()
  if (e.repeat) return
  keys.add(e.code)
  if (e.code==='KeyM') toggle()
  if (e.code==='KeyR') roll()
  if (e.code==='Space' && (!play.hidden || !rematch.hidden)) start()
})
window.addEventListener('keyup',e=>keys.delete(e.code))
window.addEventListener('blur',()=>{
  keys.clear()
  target = null
})

function drag(e) {
  const bounds = canvas.getBoundingClientRect()
  target = (e.clientY-bounds.top)*720/bounds.height
}
canvas.onpointerdown = e => {
  canvas.setPointerCapture(e.pointerId)
  if (e.timeStamp-previousTap<320) roll()
  previousTap = e.timeStamp
  drag(e)
}
canvas.onpointermove = e => {
  if (canvas.hasPointerCapture(e.pointerId)) drag(e)
}
canvas.onlostpointercapture = ()=>{ target = null }

// Stop the simulation clock for repeatable screenshots.
window.__shot = name => {
  frozen = true
  reset()
  if (name==='title') state.phase = 'title'
  else {
    begin(name==='finale' ? 2 : name==='trick' ? 1 : 0)
    Object.assign(state,{
      phase:'flight',score:2350,combo:4,distance:name==='flight' ? 1600 : 1830,
      time:6,y:355,cheer:50
    })
    state.items = state.items.filter(item=>item.x>state.distance+px)
    if (name==='flight') say('combo')
    if (name==='trick') {
      frozen = false
      roll()
      frozen = true
      state.roll = .42
      state.floaters[0].life = .52
    }
    if (name==='finale') {
      Object.assign(state,{distance:state.finish,score:18350,cheer:100})
      end('victory')
    }
  }
  render()
  return bella.decode().then(render)
}

function frame(now) {
  const dt = Math.min(.04,(now-lastTime)/1000)
  lastTime = now
  if (!frozen) {
    step(dt)
    render()
  }
  if (audio) {
    const live = !muted && !frozen && state.phase==='flight'
    volume.gain.setTargetAtTime(live ? .063 : 0,audio.currentTime,.05)
    motor.frequency.value = state.boost ? 109 : 68+3*Math.sin(now*.018)
  }
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)

function ding(hz) {
  if (!audio || muted || frozen) return
  const tone = audio.createOscillator()
  const gain = audio.createGain()
  tone.frequency.value = hz
  gain.gain.value = .11
  gain.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.38)
  tone.connect(gain).connect(audio.destination)
  tone.start()
  tone.stop(audio.currentTime+.4)
}

function toggle() {
  muted = !muted
  sound.textContent = muted ? '×' : '♫'
  sound.setAttribute('aria-pressed',String(muted))
  sound.blur()
  if (!muted) wake()
}

function say(event) {
  state.line = voices.cue(event)
  state.speech = 1.25
}

// Leave a clear lane at every obstacle, alternating high and low approaches.
function course(act) {
  const objects = []
  const heights = [321,218,262,386,466,353,213,255,431,370,246,209]
  const gaps = [445,400,358]
  for (let i = 0; i < 14+act*2; i++) {
    const x = 800+i*gaps[act]
    const y = heights[(i+act*2)%heights.length]
    objects.push({type:'ring',x,y})
    objects.push({type:i%2 ? 'flag' : 'snack',x:x+119,y})
    if (i%3 === 0 && !act) continue
    const type = y > 335 ? (i%3 ? 'balloon' : 'storm') : (i%2 ? 'pole' : 'wheel')
    // A low balloon on each deep dive breaks up level flight.
    const offset = y>450 ? 150 : 210
    objects.push({type,x:y>450 ? x-48 : x+25,y:y>335 ? y-offset : y+182})
    if (act === 2 && y < 295) objects.push({type:'storm',x:x+154,y:540})
  }
  return objects
}

function begin(act) {
  const items = course(act)
  Object.assign(state,{
    phase:'intro',act,items,y:320,vy:0,distance:0,time:0,delay:1.65,
    finish:items.at(-1).x+310,roll:0,cool:0,shield:0,boost:false,
    speech:0,floaters:[]
  })
  ding(440+act*110)
}

function reset() {
  voices.reset()
  Object.assign(state,{score:0,hull:4,combo:0,cheer:0})
  begin(0)
}

function start() {
  wake()
  frozen = false
  reset()
  play.hidden = rematch.hidden = true
}

function award(value, name, x, y) {
  state.score += value
  state.floaters.push({name,text:name+' +'+value,x,y,life:1})
}

function roll() {
  if (state.phase !== 'flight' || state.cool || frozen) return
  state.cool = 2
  state.roll = .72
  state.cheer += 25
  award(150,'ROLL',px,state.y-105)
  say('roll')
  ding(880)
  if (state.cheer >= 100) {
    state.cheer = 0
    say('cheer')
    award(500,'BRAVO',px+120,state.y+42)
  }
}

function collide(item) {
  const s = state
  const dx = item.x-s.distance-px
  const dy = s.y-item.y
  if (item.done || dx > 175 || dx < -175) return
  if (item.type === 'ring') {
    if (dx > 0) return
    item.done = true
    if (Math.abs(dy) <= 68) {
      s.combo = Math.min(5,s.combo+1)
      award(100*s.combo,'★',px+72,s.y-40)
      ding(490+s.combo*90)
      say(s.combo >= 3 ? 'combo' : 'ring')
    } else {
      s.combo = 0
      say('miss')
    }
    return
  }
  if (['snack','flag'].includes(item.type)) {
    if (Math.abs(dx)<46 && Math.abs(dy)<48) {
      item.done = true
      award(50,'',px+104,s.y+31)
      ding(1160)
      if (s.speech<=0) say(item.type)
    }
    return
  }
  // Match the rotating gondolas and the frame they hang from.
  let wheelHit = false
  if (item.type === 'wheel') {
    wheelHit = Math.hypot(dx,dy-106)<115
    for (let i=0;i<12;i++) {
      const angle = i*tau/12+s.time*.32
      const cabinX = dx+106*Math.cos(angle)
      const cabinY = 111+106*Math.sin(angle)-dy
      if (Math.abs(cabinX)<39 && Math.abs(cabinY)<29) wheelHit = true
    }
  }
  const hit = {
    pole:Math.abs(dx)<33 && dy>-26,
    wheel:wheelHit,
    storm:Math.abs(dx)<85 && Math.abs(dy)<49,
    balloon:Math.abs(dx)<62 && Math.abs(dy)<69
  }
  if (!s.shield && hit[item.type]) {
    item.done = true
    s.hull--
    s.shield = 1.6
    s.combo = 0
    ding(113)
    say(s.hull === 1 ? 'last' : 'hit')
    if (!s.hull) end('defeat')
  }
}

function end(phase) {
  state.phase = phase
  state.delay = 2.2
  if (phase !== 'complete') say(phase)
  ding(phase === 'defeat' ? 90 : 1046)
}

function step(dt) {
  const s = state
  if (s.phase === 'victory') s.time += dt
  if (s.phase === 'intro' || s.phase === 'complete') {
    s.delay -= dt
    if (s.delay<=0) {
      if (s.phase === 'complete') begin(s.act+1)
      else s.phase = 'flight'
    }
    return
  }
  if (s.phase !== 'flight') return
  s.time += dt
  for (const timer of ['shield','roll','cool','speech']) {
    s[timer] = Math.max(0,s[timer]-dt)
  }
  const up = keys.has('ArrowUp') || keys.has('KeyW')
  const down = keys.has('ArrowDown') || keys.has('KeyS')
  const velocity = target === null ? (down-up)*360 : (target-s.y)*11
  s.vy += (Math.max(-440,Math.min(440,velocity))-s.vy)*Math.min(1,dt*14)
  s.y = Math.max(141,Math.min(585,s.y+s.vy*dt))
  const boost = ['ShiftLeft','ShiftRight','Space'].some(k=>keys.has(k))
  if (boost && !s.boost) say('boost')
  s.boost = boost
  s.distance += (270+55*s.act)*(boost ? 1.55 : 1)*dt
  s.floaters = s.floaters.filter(f=>(f.life-=dt)>0)
  for (const item of s.items) {
    collide(item)
    if (!s.hull) return
  }
  if (s.distance>s.finish) end(s.act===2 ? 'victory' : 'complete')
}

function drawItem({type,x,y,done}) {
  x -= state.distance
  if (x < -180 || x > 1460) return
  if (done && ['ring','flag','snack'].includes(type)) return
  switch (type) {
    case 'ring':
      oval(x,y,46,80,null,'#ad531b',19)
      oval(x,y-2,46,80,null,gold,13)
      oval(x,y-4,45,79,null,'#fff698',4)
      star(x,y-81,27)
      star(x+45,y+22,12,cream,'#ffae21')
      break
    case 'flag':
      poly([[x-14,y+21],[x-14,y-24]],null,ink,5)
      poly([[x-14,y-24],[x+27,y-10],[x-14,y+4]],red,ink)
      break
    case 'snack':
      for (let i=-1;i<=1;i++) oval(x+i*12,y-12+Math.abs(i)*5,11,13,cream,ink)
      poly([[x-22,y-7],[x+22,y-7],[x+15,y+24],[x-15,y+24]],red,ink)
      box(x-5,y-5,10,27,1,cream)
      break
    case 'wheel':
      wheel(x,y+106,106,state.time)
      break
    case 'pole':
      box(x-8,y,16,720-y,6,cream,ink)
      for (let i=y;i<720;i+=40) box(x-7,i,14,21,0,red)
      poly([[x,y],[x+80,y+25],[x,y+45]],red,ink)
      oval(x,y,12,12,gold,ink)
      break
    case 'storm':
      for (let i=-1;i<=1;i++) oval(x+i*38,y+Math.abs(i)*12,35,33,'#575079',ink)
      label('ϟ',x,y+15,59,gold)
      break
    case 'balloon':
      balloon(x,y,1,red)
  }
}

function meter(x,title,value,max,color) {
  label(title,x,44,19,cream)
  box(x-78,62,156,13,6,'#855068')
  if (value) box(x-78,62,156*value/max,13,6,color)
}

function hud(s) {
  ctx.save()
  ctx.translate(0,4)
  ctx.scale(1,.8)
  box(24,18,1136,76,29,ink,cream)
  label(acts[s.act].name,154,49,23,cream)
  box(57,71,194,6,3,'#965671')
  box(57,71,194*s.distance/s.finish,6,3,gold)
  label('♥'.repeat(s.hull)+'♡'.repeat(4-s.hull),370,56,34,'#ff7171')
  label(String(s.score).padStart(6,'0'),559,57,37,gold)
  meter(752,'COMBO ×'+Math.max(1,s.combo),s.combo,5,gold)
  const mood = window.SkyshowCrowd?.moodFor?.(s.cheer) ?? 'CROWD'
  meter(964,mood,s.cheer,100,'#48efcf')
  label(s.cool ? s.cool.toFixed(1) : 'R ↻',1103,56,24,cream)
  ctx.restore()
}

function panel(s) {
  const act = acts[s.act]
  const intro = s.phase === 'intro'
  const complete = s.phase === 'complete'
  const title = intro ? act.name : complete ? 'Act complete!' :
    s.phase === 'victory' ? 'Bravo, Bella!' : 'Show over!'
  const sub = intro ? act.intro : complete ? act.crowd : s.line
  ctx.save()
  if (s.phase==='victory') {
    ctx.translate(160,90)
    ctx.scale(.75,.75)
  }
  box(343,180,594,366,43,ink)
  box(343,171,594,366,43,cream,ink)
  box(356,184,568,340,34,null,red)
  star(427,230,24)
  star(853,230,24)
  label('★  ACT '+(s.act+1)+'  ★',640,231,30)
  label(title,640,303,57,red,ink,3,'Georgia,serif')
  label(sub,640,369,30)
  label(intro ? 'Get ready…' : s.score+' POINTS',640,416,24)
  ctx.restore()
}

function ribbon(y,spin,front) {
  ctx.save()
  ctx.translate(px,y)
  ctx.rotate(-.32+.14*Math.sin(spin))
  ctx.globalAlpha = Math.min(1,2*Math.sin(spin/2))
  const start = front ? 0 : Math.PI
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.ellipse(0,0,139,57,0,start,start+Math.PI)
  shape(null,'#ff941b',11)
  shape(null,gold,7)
  shape(null,cream,2)
  for (let i=0;i<8;i++) {
    const a = start+((i+spin*4/tau)%8)*Math.PI/8
    const pulse = Math.sin(spin*3+i*4)
    star(151*Math.cos(a),76*Math.sin(a),10+5*pulse,gold,cream)
  }
  ctx.restore()
}

function celebrate(t) {
  burst(225,222,141+32*Math.sin(t*4),gold)
  burst(1040,295,161+35*Math.cos(t*4),cream)
  const colors = [gold,red,cream,'#48efcf']
  for (let i=0;i<130;i++) {
    ctx.save()
    ctx.translate(i*379%1280+20*Math.sin(i+t*3),(i*137+t*(80+i%7*13))%750-15)
    ctx.rotate(i+t*4)
    ctx.fillStyle = colors[i%4]
    ctx.fillRect(-4,-8,8,16)
    ctx.restore()
  }
}

function render() {
  const s = state
  ctx.lineJoin = 'round'
  play.hidden = s.phase !== 'title'
  rematch.hidden = !['victory','defeat'].includes(s.phase)
  rematch.classList.toggle('victory',s.phase==='victory')
  if (!play.hidden) return poster()
  scenery(s.act,s.distance,s.time,false)
  s.items.forEach(drawItem)
  const spin = s.roll ? tau*(1-s.roll/.72) : 0
  for (let i=0;i<17;i++) {
    const d = i*14+s.distance%14
    const y = s.y+9-s.vy*d/650+Math.sin(d/31+spin)*9
    ctx.globalAlpha = (17-i)/21
    oval(px-73-d,y,18,7+i*.51,s.boost ? gold : cream)
  }
  ctx.globalAlpha = 1
  if (s.roll) ribbon(s.y,spin,false)
  ctx.globalAlpha = s.shield && Math.floor(s.time*10)%2 ? .35 : 1
  plane(px,s.y,.29,s.vy*.00074,spin)
  ctx.globalAlpha = 1
  const rolling = s.floaters.some(f=>f.name==='ROLL')
  if (s.roll) ribbon(s.y,spin,true)
  if (s.speech && s.phase==='flight') {
    const y = rolling ? s.y+107 : s.y<220 ? s.y+91 : s.y-91
    const sign = Math.sign(s.y-y)
    poly([[206,y],[237,y+sign*36],[243,y]],cream,ink)
    box(92,y-22,280,44,20,cream,ink)
    label(s.line,232,y,22)
  }
  for (const f of s.floaters) {
    const roll = f.name==='ROLL'
    const y = (roll ? s.y-105 : f.y)-60*(1-f.life)
    const nearHud = roll && y<110
    label(f.text,nearHud ? px+207 : f.x,nearHud ? 110 : y,30,gold,ink,6)
  }
  if (s.phase==='victory') celebrate(s.time)
  hud(s)
  if (s.phase!=='flight') panel(s)
}
