import { SR, voice, events, taps } from './music.js'
import { sat, S, C } from './loom.js'
export class Sound {
  constructor() {
    this.on = false
    this.sources = new Set()
    this.index = 0
    this.last = -1
    this.key = ''
    this.iter = 0
  }
  enable(on) {
    if (on && !this.ctx) {
      let ctx = (this.ctx = new AudioContext({ sampleRate: SR, latencyHint: 'interactive' }))
      let mix = (this.mix = ctx.createGain()),
        shape = ctx.createWaveShaper(),
        a = new Float32Array(2049)
      for (let i = 0; i < a.length; i++) a[i] = 0.96 * Math.tanh(1.64 * (i / 1024 - 1))
      shape.curve = a
      mix.connect(shape)
      shape.connect(ctx.destination)
      this.bus = ctx.createGain()
      for (let [t, g, x] of taps) {
        let d = ctx.createDelay(1),
          b = ctx.createGain(),
          pan = ctx.createStereoPanner()
        d.delayTime.value = t
        b.gain.value = g
        pan.pan.value = x
        this.bus.connect(d)
        d.connect(b)
        b.connect(pan)
        pan.connect(mix)
      }
    }
    if (this.ctx) {
      this.ctx.resume()
      this.mix.gain.setTargetAtTime(on ? 0.92 : 0, this.ctx.currentTime, 0.012)
    }
    this.on = on
    this.last = -1
    if (!on) this.stop()
  }
  stop() {
    for (let x of this.sources)
      try {
        x.stop()
      } catch {}
    this.sources.clear()
    this.last = -1
  }
  trigger(e, delay = 0, rate = 1, vol = 1) {
    if (!this.on) return
    let c = this.ctx,
      a = voice(e),
      b = c.createBuffer(1, a.length, SR)
    b.copyToChannel(a, 0)
    let s = c.createBufferSource(),
      pan = c.createStereoPanner(),
      g = c.createGain()
    pan.pan.value = (e.pan || 0) * 0.83
    g.gain.value = vol
    s.buffer = b
    s.playbackRate.value = rate
    s.connect(g)
    g.connect(pan)
    pan.connect(this.bus)
    this.sources.add(s)
    s.onended = () => {
      this.sources.delete(s)
      pan.disconnect()
      s.disconnect()
      g.disconnect()
    }
    s.start(c.currentTime + Math.max(0, delay))
  }
  event(v, m, p = 0.57, pan = 0, len = 1.23) {
    this.trigger({ voice: v, midi: m, power: p, pan, time: 0, len })
  }
  clock(key, t, speed = 1) {
    if (!this.on) return
    if (key !== this.key || t < this.last - 0.125 || this.last < 0 || t > this.last + 0.59) {
      let seek = Math.max(0, t - 0.034)
      this.index = events.findIndex((e) => e.time >= seek)
      if (this.index < 0) this.index = events.length
      this.key = key
    }
    this.last = t
    let horizon = t + 0.081 * speed
    while (this.index < events.length && events[this.index].time <= horizon) {
      let e = events[this.index++]
      this.trigger(e, (e.time - t) / speed, speed, key === 'show' ? 1 : 0.84)
    }
  }
}
