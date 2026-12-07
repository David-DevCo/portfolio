// Pista instrumental original generada por código (sin derechos de terceros).
// Beat tech suave en La menor: Am - F - C - G, 112 BPM, pad + arpegio + bajo + batería.
// Uso: node scripts/video/musica.js salida.wav [segundos]
const fs = require("fs");

const SR = 44100;
const BPM = 112;
const BEAT = 60 / BPM;

const nota = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

// Acordes (MIDI): La menor, Fa, Do, Sol — 2 compases cada uno
const ACORDES = [
  [57, 60, 64], // Am
  [53, 57, 60], // F
  [48, 52, 55], // C
  [55, 59, 62], // G
];

// Ruido determinista para que cada render suene igual
let semilla = 12345;
const ruido = () => {
  semilla = (semilla * 1103515245 + 12345) & 0x7fffffff;
  return semilla / 0x3fffffff - 1;
};

function generar(segundos, cortes = []) {
  const n = Math.floor(segundos * SR);
  const L = new Float32Array(n);
  const R = new Float32Array(n);
  const compas = BEAT * 4;
  const total = segundos;

  // Envolvente general: entrada y salida suaves
  const general = (t) => Math.min(1, t / 1.5) * Math.min(1, (total - t) / 2.0);

  const sumar = (i, v, pan = 0) => {
    L[i] += v * (1 - Math.max(0, pan));
    R[i] += v * (1 + Math.min(0, pan));
  };

  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const idx = Math.floor(t / (compas * 2)) % ACORDES.length;
    const acorde = ACORDES[idx];
    const g = general(t);

    // Pad: tres voces con leve desafinación, cambia suave en cada acorde
    let pad = 0;
    for (const m of acorde) {
      const f = nota(m);
      pad += Math.sin(2 * Math.PI * f * t) + 0.5 * Math.sin(2 * Math.PI * f * 1.003 * t);
    }
    const tAcorde = t % (compas * 2);
    const envPad = Math.min(1, tAcorde / 0.4) * 0.9 + 0.1;
    sumar(i, pad * 0.022 * envPad * g, 0);

    // Bajo: raíz una octava abajo, en negras
    const tBeat = t % BEAT;
    const fBajo = nota(acorde[0] - 12);
    sumar(i, Math.sin(2 * Math.PI * fBajo * t) * Math.exp(-tBeat * 3) * 0.10 * g, 0);

    // Arpegio en corcheas (entra a los 3.5 s)
    if (t > 3.4) {
      const corchea = BEAT / 2;
      const k = Math.floor(t / corchea);
      const tc = t % corchea;
      const patron = [0, 1, 2, 1, 2, 0, 1, 2];
      const m = acorde[patron[k % patron.length]] + 12;
      const f = nota(m);
      const env = Math.exp(-tc * 9);
      const v = (Math.sin(2 * Math.PI * f * t) + 0.25 * Math.sin(2 * Math.PI * 2 * f * t)) * env * 0.05 * g;
      sumar(i, v, k % 2 ? 0.35 : -0.35);
    }

    // Bombo en cada tiempo (entra a los 1.7 s)
    if (t > 1.7) {
      const fase = 2 * Math.PI * (50 * tBeat + (90 / 30) * (1 - Math.exp(-tBeat * 30)));
      sumar(i, Math.sin(fase) * Math.exp(-tBeat * 9) * 0.32 * g, 0);
    }

    // Hi-hat a contratiempo y clap en 2 y 4 (entran con el arpegio)
    if (t > 3.4) {
      const tOff = (t + BEAT / 2) % BEAT;
      sumar(i, ruido() * Math.exp(-tOff * 60) * 0.035 * g, 0.2);
      const t24 = (t - BEAT) % (BEAT * 2);
      if (t24 >= 0) sumar(i, ruido() * Math.exp(-t24 * 25) * 0.06 * g, -0.1);
    }
  }

  // "Swoosh" suave en cada cambio de escena: ruido que sube y baja en ~0.45 s,
  // filtrado con un pasa-bajos simple y paneado de izquierda a derecha
  for (const c of cortes) {
    const ini = Math.max(0, Math.floor((c - 0.3) * SR));
    const fin = Math.min(n, Math.floor((c + 0.15) * SR));
    let lp = 0;
    for (let i = ini; i < fin; i++) {
      const x = (i - ini) / (fin - ini); // 0..1
      const env = Math.sin(Math.PI * x) ** 2;
      const corte = 0.04 + 0.25 * x; // se abre el filtro: sensación de barrido
      lp += corte * (ruido() - lp);
      const v = lp * env * 0.55;
      L[i] += v * (1 - x);
      R[i] += v * x;
    }
  }

  // Normalizar a -3 dBFS de pico
  let pico = 0;
  for (let i = 0; i < n; i++) pico = Math.max(pico, Math.abs(L[i]), Math.abs(R[i]));
  const gan = pico > 0 ? 0.707 / pico : 1;

  const datos = Buffer.alloc(n * 4);
  for (let i = 0; i < n; i++) {
    datos.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * gan)) * 32767), i * 4);
    datos.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * gan)) * 32767), i * 4 + 2);
  }
  const cab = Buffer.alloc(44);
  cab.write("RIFF", 0);
  cab.writeUInt32LE(36 + datos.length, 4);
  cab.write("WAVE", 8);
  cab.write("fmt ", 12);
  cab.writeUInt32LE(16, 16);
  cab.writeUInt16LE(1, 20);
  cab.writeUInt16LE(2, 22);
  cab.writeUInt32LE(SR, 24);
  cab.writeUInt32LE(SR * 4, 28);
  cab.writeUInt16LE(4, 32);
  cab.writeUInt16LE(16, 34);
  cab.write("data", 36);
  cab.writeUInt32LE(datos.length, 40);
  return Buffer.concat([cab, datos]);
}

module.exports = { generar };

if (require.main === module) {
  const out = process.argv[2] || "musica.wav";
  const seg = Number(process.argv[3] || 28);
  fs.writeFileSync(out, generar(seg));
  console.log(out);
}
