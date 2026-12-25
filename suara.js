// Bunyi dibuat langsung oleh peramban (Web Audio), tanpa berkas audio. Nama benda diucapkan oleh suara bahasa Indonesia di perangkat.
const Suara = (() => {
  // Dipisah dari AudioContext supaya bisa dirender offline saat diuji.
  function mesin(ctx) {
    const keluar = ctx.createGain();
    keluar.gain.value = 0.55;
    const batas = ctx.createDynamicsCompressor();
    batas.threshold.value = -14;
    batas.ratio.value = 12;
    keluar.connect(batas).connect(ctx.destination);
    const kini = () => ctx.currentTime + 0.01;

    function garis(param, titik, t) {
      titik.forEach(([d, v], i) => i ? param.linearRampToValueAtTime(v, t + d) : param.setValueAtTime(v, t + d));
    }
    function nada(f, { t = kini(), lama = 0.3, jenis = 'sine', keras = 0.4, ke = f } = {}) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = jenis;
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(ke, t + lama);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(keras, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + lama);
      o.connect(g).connect(keluar);
      o.start(t); o.stop(t + lama + 0.02);
    }
    // Tenggorokan sederhana: gelombang gergaji lewat dua formant yang bergerak.
    function vokal({ t = kini(), lama, f0, f1, f2, getar, keras = 0.9 }) {
      const o = ctx.createOscillator(), amp = ctx.createGain();
      o.type = 'sawtooth';
      garis(o.frequency, f0, t);
      garis(amp.gain, [[0, 0], [Math.min(0.05, lama / 4), keras], [lama * 0.7, keras * 0.8], [lama, 0]], t);
      let masuk = o;
      if (getar) {
        const am = ctx.createGain(), lfo = ctx.createOscillator(), dalam = ctx.createGain();
        am.gain.value = 0.6; dalam.gain.value = 0.4; lfo.frequency.value = getar;
        lfo.connect(dalam).connect(am.gain);
        lfo.start(t); lfo.stop(t + lama);
        o.connect(am); masuk = am;
      }
      [[f1, 5, 1], [f2, 8, 0.55]].forEach(([titik, q, k]) => {
        const s = ctx.createBiquadFilter(), g = ctx.createGain();
        s.type = 'bandpass'; s.Q.value = q; g.gain.value = k;
        garis(s.frequency, titik, t);
        masuk.connect(s).connect(g).connect(amp);
      });
      amp.connect(keluar);
      o.start(t); o.stop(t + lama + 0.02);
    }
    function desis(lama, frek, keras, jenis = 'highpass', t = kini()) {
      const n = Math.ceil(ctx.sampleRate * lama), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = b; f.type = jenis; f.frequency.value = frek; g.gain.value = keras;
      s.connect(f).connect(g).connect(keluar); s.start(t);
    }

    return {
      kucing: () => vokal({ lama: 0.8, f0: [[0, 480], [0.22, 690], [0.8, 400]], f1: [[0, 420], [0.3, 950], [0.8, 480]], f2: [[0, 2300], [0.3, 1500], [0.8, 900]] }),
      sapi: () => vokal({ lama: 1.3, f0: [[0, 118], [0.35, 152], [1.3, 108]], f1: [[0, 260], [0.4, 480], [1.3, 380]], f2: [[0, 700], [0.4, 900], [1.3, 760]], keras: 1.3 }),
      kambing: () => vokal({ lama: 0.95, f0: [[0, 300], [0.15, 345], [0.95, 290]], f1: [[0, 420], [0.15, 680], [0.95, 640]], f2: [[0, 1500], [0.15, 1850], [0.95, 1750]], getar: 9 }),
      ayam: () => {
        const t = kini();
        [0, 0.17, 0.34].forEach((d) => vokal({ t: t + d, lama: 0.1, f0: [[0, 520], [0.1, 380]], f1: [[0, 850]], f2: [[0, 1700]] }));
        vokal({ t: t + 0.52, lama: 0.36, f0: [[0, 480], [0.14, 860], [0.36, 520]], f1: [[0, 800], [0.14, 1100], [0.36, 850]], f2: [[0, 1800]] });
      },
      bebek: () => { const t = kini(); [0, 0.23, 0.46].forEach((d) => vokal({ t: t + d, lama: 0.17, f0: [[0, 250], [0.17, 185]], f1: [[0, 1050], [0.17, 780]], f2: [[0, 2100]], keras: 1.1 })); },
      katak: () => { const t = kini(); [0, 0.38].forEach((d) => vokal({ t: t + d, lama: 0.3, f0: [[0, 95], [0.3, 135]], f1: [[0, 420], [0.3, 820]], f2: [[0, 1300]], getar: 32, keras: 1.4 })); },
      letus: () => { desis(0.12, 900, 0.7); nada(420, { ke: 90, lama: 0.12, keras: 0.5 }); },
      bilah: (f) => { nada(f, { lama: 1.1, keras: 0.5 }); nada(f * 3.93, { lama: 0.22, keras: 0.14 }); },
      klakson: () => { const t = kini(); [0, 0.2].forEach((d) => [392, 494].forEach((f) => nada(f, { t: t + d, lama: 0.17, jenis: 'triangle', keras: 0.4 }))); },
      plop: () => nada(380, { ke: 620, lama: 0.09, keras: 0.18 }),
      angkat: () => nada(420, { ke: 560, lama: 0.1, keras: 0.2 }),
      pas: () => { const t = kini(); nada(659, { t, lama: 0.25 }); nada(988, { t: t + 0.1, lama: 0.4 }); },
      balik: () => nada(330, { ke: 220, lama: 0.22, keras: 0.2 }),
      bintang: () => { const t = kini(); [784, 988, 1175, 1568].forEach((f, i) => nada(f, { t: t + i * 0.07, lama: 0.35, keras: 0.3 })); },
      gosok: () => desis(0.14, 1500 + Math.random() * 900, 0.5, 'bandpass'),
      busa: () => nada(500 + Math.random() * 300, { ke: 1200, lama: 0.09, keras: 0.28 }),
      kunyah: () => { const t = kini(); [0, 0.26, 0.52, 0.78].forEach((d) => { desis(0.12, 900, 1.1, 'lowpass', t + d); nada(190, { t: t + d, ke: 120, lama: 0.12, keras: 0.35 }); }); },
      hore: () => { const t = kini(); [523, 659, 784, 1047, 784, 1047].forEach((f, i) => { nada(f, { t: t + i * 0.12, lama: 0.4, jenis: 'triangle' }); }); },
    };
  }

  let ctx, alat, suaraId = null, tunda, ucapSiap = false;
  const bisaUcap = 'speechSynthesis' in window;

  function cariSuara() {
    const id = speechSynthesis.getVoices().filter((v) => /^(id|in)([-_]|$)/i.test(v.lang));
    suaraId = id.find((v) => v.localService) || id[0] || null;
  }
  if (bisaUcap) {
    cariSuara();
    speechSynthesis.addEventListener?.('voiceschanged', cariSuara);
  }

  // Peramban baru mengizinkan suara setelah sentuhan pertama selesai, jadi dipanggil pada tiap jenis sentuhan.
  function bangunkan(e) {
    if (!ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      ctx = new Ctx();
      alat = mesin(ctx);
    }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
    if (bisaUcap && !ucapSiap && e && e.type !== 'pointerdown') {
      ucapSiap = true;
      if (!speechSynthesis.speaking) {
        const kosong = new SpeechSynthesisUtterance(' ');
        kosong.volume = 0;
        speechSynthesis.speak(kosong);
      }
    }
  }
  ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'].forEach((j) => addEventListener(j, bangunkan, { capture: true, passive: true }));

  function bunyi(nama, ...arg) {
    bangunkan();
    alat?.[nama]?.(...arg);
  }
  // Tanpa suara bahasa Indonesia lebih baik diam daripada diucapkan dengan logat asing.
  function ucap(kata, jeda = 0) {
    if (!bisaUcap) return;
    clearTimeout(tunda);
    tunda = setTimeout(() => {
      if (!suaraId) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(kata);
      u.voice = suaraId; u.lang = suaraId.lang; u.rate = 0.85; u.pitch = 1.2;
      speechSynthesis.speak(u);
    }, jeda);
  }
  function diam() {
    clearTimeout(tunda);
    if (bisaUcap) speechSynthesis.cancel();
  }
  return { mesin, bunyi, ucap, diam, adaSuaraId: () => !!suaraId };
})();
