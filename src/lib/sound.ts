// Efectos de sonido sintetizados con Web Audio (sin archivos de audio).
// Los navegadores solo permiten sonar después de una interacción (clic/tecla),
// por eso el contexto se crea en el primer disparo del cañón y el ancla solo
// suena si ese contexto ya existe y está activo.

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };

let ctx: AudioContext | null = null;

/** Devuelve el contexto de audio. Con `create` lo crea (llamar solo tras un clic). */
export function getAudio(create = false): AudioContext | null {
  if (!ctx && create && typeof window !== "undefined") {
    const AC = window.AudioContext ?? (window as WebkitWindow).webkitAudioContext;
    if (AC) ctx = new AC();
  }
  return ctx;
}

function noiseBuffer(ac: AudioContext, seconds: number) {
  const length = Math.floor(ac.sampleRate * seconds);
  const buffer = ac.createBuffer(1, length, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

/** Cañonazo: ruido filtrado (explosión) + tono grave (golpe). */
export function playCannon(ac: AudioContext) {
  const now = ac.currentTime;
  const master = ac.createGain();
  master.gain.value = 0.45;
  master.connect(ac.destination);

  const noise = ac.createBufferSource();
  noise.buffer = noiseBuffer(ac, 1.2);
  const filter = ac.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1200, now);
  filter.frequency.exponentialRampToValueAtTime(120, now + 1);
  const noiseGain = ac.createGain();
  noiseGain.gain.setValueAtTime(1, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);
  noise.connect(filter).connect(noiseGain).connect(master);
  noise.start(now);
  noise.stop(now + 1.2);

  const osc = ac.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(95, now);
  osc.frequency.exponentialRampToValueAtTime(32, now + 0.45);
  const oscGain = ac.createGain();
  oscGain.gain.setValueAtTime(1, now);
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
  osc.connect(oscGain).connect(master);
  osc.start(now);
  osc.stop(now + 0.6);
}

/** Ancla tocando fondo: golpe sordo + resonancia metálica corta. */
export function playClank(ac: AudioContext) {
  const now = ac.currentTime;
  const master = ac.createGain();
  master.gain.value = 0.22;
  master.connect(ac.destination);

  [420, 1130, 1870].forEach((freq, i) => {
    const osc = ac.createOscillator();
    osc.type = "sine";
    osc.frequency.value = freq;
    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.6 / (i + 1), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9 - i * 0.2);
    osc.connect(gain).connect(master);
    osc.start(now);
    osc.stop(now + 0.9);
  });

  const thud = ac.createBufferSource();
  thud.buffer = noiseBuffer(ac, 0.3);
  const filter = ac.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 300;
  const gain = ac.createGain();
  gain.gain.setValueAtTime(0.9, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
  thud.connect(filter).connect(gain).connect(master);
  thud.start(now);
  thud.stop(now + 0.3);
}
