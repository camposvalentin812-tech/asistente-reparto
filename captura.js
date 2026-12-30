// Toma el audio del micrófono y lo entrega en bloques al reconocedor sin conexión.
class Captura extends AudioWorkletProcessor {
  constructor() { super(); this.bloque = new Float32Array(4096); this.n = 0; }
  process(entradas) {
    const canal = entradas[0]?.[0];
    if (!canal) return true;
    for (let i = 0; i < canal.length; i++) {
      this.bloque[this.n++] = canal[i];
      if (this.n === 4096) { this.port.postMessage(this.bloque, [this.bloque.buffer]); this.bloque = new Float32Array(4096); this.n = 0; }
    }
    return true;
  }
}
registerProcessor('captura', Captura);
