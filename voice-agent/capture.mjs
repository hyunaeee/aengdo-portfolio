// AudioWorklet: buffer 32 ms PCM frames; never start capture on page load.
class Frames extends AudioWorkletProcessor {
  constructor() {
    super()
    this.samples = new Float32Array(512)
    this.index = 0
  }
  process(inputs) {
    const mono = inputs[0]?.[0]
    if (mono) for (const sample of mono) {
      this.samples[this.index++] = sample
      if (this.index === this.samples.length) {
        this.port.postMessage(this.samples)
        this.index = 0
      }
    }
    return true
  }
}
registerProcessor('frames',Frames)
