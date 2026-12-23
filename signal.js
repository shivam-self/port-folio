// Project a braided tube of points onto the hero canvas.
const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const tau = 2 * Math.PI
const points = []
for (let i = 0; i < 490; i++) {
  const t = tau * i / 490
  for (let j = 0; j < 62; j++) {
    const v = tau * j / 62 + 2 * t
    const r = 122 + 43 * Math.cos(3*t) + 40 * Math.cos(v)
    const x = r * Math.cos(2*t), y = r * Math.sin(2*t)
    const z = 66 * Math.sin(3*t) + 40 * Math.sin(v)
    points.push([x, y, z, Math.cos(v), Math.sin(t*3)])
  }
}
let tilt = 0.56, spin = -0.28
function draw() {
  const size = canvas.width = canvas.height = Math.min(1500, canvas.clientWidth * 2)
  ctx.setTransform(size/480,0,0,size/480,size/2,size/2)
  ctx.globalCompositeOperation = 'lighter'
  const c = Math.cos(tilt), s = Math.sin(tilt), a = Math.cos(spin), b = Math.sin(spin)
  for (const [x,y,z,n,h] of points) {
    const k = y*c-z*s, depth = (y*s+z*c)/200
    const radius = 1.12 + depth*.65 + n*.2
    ctx.fillStyle = h > .35 ? '#32dfff' : h < -.35 ? '#535bff' : '#278bff'
    ctx.globalAlpha = .52 + depth*.41 + n*.13
    ctx.beginPath()
    ctx.arc(x*a-k*b,x*b+k*a,radius,0,tau)
    ctx.fill()
  }
}
window.addEventListener('resize', draw)
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  canvas.onpointermove = e => {
    tilt = .56 + (e.offsetY/canvas.clientHeight-.5)*.85
    spin = -.28 + (e.offsetX/canvas.clientWidth-.5)*1.1
    requestAnimationFrame(draw)
  }
}
draw()
