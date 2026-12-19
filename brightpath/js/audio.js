// BrightPath (အလင်းလမ်း) — Dual-Layer Offline Audio Engine
// Priority 1: Local human-recorded MP3 (assets/audio/{lang}/{key}.mp3 via audio manifest)
// Priority 2: Web Speech API (speechSynthesis) + gentle Web Audio API synthesized SFX

let audioCtx = null;
let currentHtmlAudio = null;
let activeSpeakBtn = null;
let audioManifest = { my: [], en: [] };
let manifestLoaded = false;

async function ensureManifestLoaded() {
  if (manifestLoaded) return audioManifest;
  manifestLoaded = true;
  try {
    const res = await fetch('./assets/audio/manifest.json');
    if (res.ok) {
      const data = await res.json();
      audioManifest = {
        my: Array.isArray(data.my) ? data.my : [],
        en: Array.isArray(data.en) ? data.en : []
      };
    }
  } catch {
    audioManifest = { my: [], en: [] };
  }
  return audioManifest;
}

function getAudioContext() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(ctx, freq, startOffset, duration, type = 'sine', volume = 0.09, endFreq = null) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  }
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSfx(kind = 'tap') {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    switch (kind) {
      case 'tap':
        playTone(ctx, 520, 0, 0.07, 'sine', 0.07, 680);
        break;
      case 'step':
        playTone(ctx, 440, 0, 0.09, 'triangle', 0.07);
        playTone(ctx, 554.37, 0.07, 0.12, 'triangle', 0.07);
        break;
      case 'circuit':
        playTone(ctx, 523.25, 0, 0.12, 'sine', 0.09);
        playTone(ctx, 659.25, 0.09, 0.12, 'sine', 0.09);
        playTone(ctx, 783.99, 0.18, 0.22, 'triangle', 0.1);
        break;
      case 'success':
        playTone(ctx, 523.25, 0, 0.11, 'sine', 0.09);
        playTone(ctx, 659.25, 0.09, 0.11, 'sine', 0.09);
        playTone(ctx, 783.99, 0.18, 0.22, 'triangle', 0.1);
        break;
      case 'water':
        playTone(ctx, 380, 0, 0.08, 'sine', 0.07, 560);
        playTone(ctx, 480, 0.07, 0.09, 'sine', 0.07, 720);
        break;
      case 'launch':
        playTone(ctx, 130, 0, 0.35, 'sawtooth', 0.04, 240);
        playTone(ctx, 260, 0.12, 0.38, 'triangle', 0.06, 520);
        break;
      case 'warning':
      case 'alert':
        playTone(ctx, 330, 0, 0.14, 'triangle', 0.08, 280);
        playTone(ctx, 270, 0.15, 0.18, 'triangle', 0.07, 230);
        break;
      case 'celebrate':
        playTone(ctx, 523.25, 0, 0.12, 'triangle', 0.09);
        playTone(ctx, 659.25, 0.11, 0.12, 'triangle', 0.09);
        playTone(ctx, 783.99, 0.22, 0.14, 'triangle', 0.1);
        playTone(ctx, 1046.5, 0.34, 0.32, 'sine', 0.11);
        break;
      default:
        playTone(ctx, 480, 0, 0.07, 'sine', 0.06);
    }
  } catch {
    // Never fail mission flow if audio context is unavailable
  }
}

function clearSpeakingUi() {
  if (activeSpeakBtn) {
    activeSpeakBtn.classList.remove('is-speaking');
    activeSpeakBtn = null;
  }
}

export function stopSpeaking() {
  clearSpeakingUi();
  if (currentHtmlAudio) {
    try {
      currentHtmlAudio.pause();
      currentHtmlAudio.currentTime = 0;
    } catch {
      // ignore
    }
    currentHtmlAudio = null;
  }
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

function speakWithWebSpeech(text, lang, buttonEl) {
  if (!('speechSynthesis' in window) || !text) {
    playSfx('step');
    clearSpeakingUi();
    return;
  }

  try {
    const synth = window.speechSynthesis;
    synth.cancel();

    const voices = synth.getVoices ? synth.getVoices() : [];
    const targetPrefix = lang === 'my' ? 'my' : 'en';
    const matchingVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(targetPrefix));

    // If Burmese voice is unavailable on this device, still attempt standard utterance
    // only when matching or English fallback makes sense, and play a gentle chime so it never feels silent.
    if (lang === 'my' && !matchingVoice) {
      playSfx('step');
      if (buttonEl) {
        setTimeout(() => {
          if (activeSpeakBtn === buttonEl) clearSpeakingUi();
        }, 700);
      }
      return;
    }

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === 'my' ? 'my-MM' : 'en-US';
    if (matchingVoice) utter.voice = matchingVoice;
    utter.rate = 0.94;
    utter.pitch = 1.04;

    utter.onend = () => clearSpeakingUi();
    utter.onerror = () => clearSpeakingUi();

    playSfx('tap');
    synth.speak(utter);
  } catch {
    playSfx('step');
    clearSpeakingUi();
  }
}

export async function speak(key, text, lang = 'my', buttonEl = null) {
  stopSpeaking();

  if (buttonEl) {
    activeSpeakBtn = buttonEl;
    buttonEl.classList.add('is-speaking');
  }

  const manifest = await ensureManifestLoaded();
  const hasRecordedClip = key && Array.isArray(manifest[lang]) && manifest[lang].includes(key);

  if (hasRecordedClip) {
    const clipUrl = `./assets/audio/${lang}/${key}.mp3`;
    try {
      const audio = new Audio(clipUrl);
      currentHtmlAudio = audio;
      audio.onended = () => {
        currentHtmlAudio = null;
        clearSpeakingUi();
      };
      audio.onerror = () => {
        currentHtmlAudio = null;
        speakWithWebSpeech(text, lang, buttonEl);
      };
      await audio.play();
      return;
    } catch {
      currentHtmlAudio = null;
    }
  }

  speakWithWebSpeech(text, lang, buttonEl);
}

// Preload manifest early
ensureManifestLoaded();
