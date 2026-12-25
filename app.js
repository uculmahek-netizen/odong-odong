// Inti mainan: ruang, tugas, bintang, pawai, dan halaman odong-odong. Isi tiap permainan ada di permainan.js.
const Main = (() => {
  const $ = (s, akar = document) => akar.querySelector(s);
  const tenang = matchMedia('(prefers-reduced-motion: reduce)');
  const acak = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pilih = (a) => a[Math.random() * a.length | 0];
  const tengah = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const buat = (tag, kelas, isi = '') => { const e = document.createElement(tag); if (kelas) e.className = kelas; e.innerHTML = isi; if (tag === 'button') e.type = 'button'; return e; };

  // Bereaksi begitu jari menempel; klik tanpa jari berasal dari papan ketik atau pembaca layar.
  function ketuk(el, fn) {
    el.addEventListener('pointerdown', (e) => { if (e.button) return; e.stopPropagation(); fn(e.clientX, e.clientY, e); });
    el.addEventListener('click', (e) => { if (e.detail === 0) fn(...tengah(el), e); });
  }
  const gerak = (el, bingkai, opsi) => el.animate(bingkai, tenang.matches ? { ...opsi, duration: 1, delay: 0 } : opsi);
  const lompat = (el) => gerak(el, [{ transform: 'none' }, { transform: 'scale(1.08,.9)' }, { transform: 'translateY(-9%) scale(.96,1.06)' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' });
  const geleng = (el) => gerak(el, [0, -7, 7, -5, 5, 0].map((d) => ({ transform: `rotate(${d}deg)` })), { duration: 600, easing: 'ease-in-out' });

  function riak(x, y) {
    const r = buat('div', 'riak');
    r.style.left = x + 'px'; r.style.top = y + 'px';
    document.body.append(r);
    gerak(r, [{ transform: 'scale(.2)', opacity: 1 }, { transform: 'scale(1)', opacity: 0 }], { duration: 450, easing: 'ease-out' }).onfinish = () => r.remove();
  }
  function serpih(x, y, warna, n = 10, jauh = 130) {
    if (tenang.matches) return;
    for (let i = 0; i < n; i++) {
      const s = buat('div', 'serpih'), a = (i / n) * Math.PI * 2 + Math.random() * .5, d = jauh * (.5 + Math.random() * .6);
      s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.background = Array.isArray(warna) ? warna[i % warna.length] : warna;
      if (i % 3 === 0) s.style.borderRadius = '50%';
      document.body.append(s);
      const dx = Math.cos(a) * d, dy = Math.sin(a) * d;
      s.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx}px,${dy}px) rotate(200deg)`, opacity: 1, offset: .5, easing: 'ease-in' },
        { transform: `translate(${dx * 1.2}px,${dy + 110}px) rotate(380deg) scale(.4)`, opacity: 0 }], { duration: 800, easing: 'cubic-bezier(.1,.8,.4,1)' }).onfinish = () => s.remove();
    }
  }
  // Kata yang baru disebut melayang di dekat bendanya.
  function kata(el, teks) {
    document.querySelectorAll('.sebut').forEach((e) => e.remove());
    const r = el.getBoundingClientRect(), k = buat('div', 'sebut');
    k.textContent = teks;
    document.body.append(k);
    const w = k.offsetWidth / 2 + 8;
    k.style.left = Math.max(w, Math.min(innerWidth - w, r.left + r.width / 2)) + 'px';
    k.style.top = Math.max(innerHeight * .2, r.top + r.height * .1) + 'px';
    k.animate([{ transform: 'translate(-50%,0) scale(.6)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: .12 }, { transform: 'translate(-50%,-60%)', opacity: 1, offset: .8 }, { transform: 'translate(-50%,-70%)', opacity: 0 }], 1500).onfinish = () => k.remove();
  }

  // Benda yang bisa diseret. lepas() mengembalikan true bila benda diterima di tempatnya.
  function seret(k, { mulai, lepas, boleh = () => true }) {
    let pegang = null, ax, ay, dx = 0, dy = 0;
    const posisi = () => { k.style.transform = dx || dy ? `translate(${dx}px,${dy}px)` : ''; };
    k.addEventListener('pointerdown', (e) => {
      if (e.button || pegang !== null || !boleh()) return;
      e.stopPropagation();
      // Benda yang masih meluncur pulang boleh ditangkap lagi tepat di tempat ia terlihat.
      const [x, y] = tengah(k);
      k.getAnimations().forEach((a) => a.cancel());
      const [x0, y0] = tengah(k);
      dx = x - x0; dy = y - y0; posisi();
      pegang = e.pointerId; ax = e.clientX - dx; ay = e.clientY - dy;
      try { k.setPointerCapture(pegang); } catch {}
      k.classList.add('digenggam');
      mulai();
    });
    k.addEventListener('pointermove', (e) => { if (e.pointerId !== pegang) return; dx = e.clientX - ax; dy = e.clientY - ay; posisi(); });
    const selesai = (e) => {
      if (e.pointerId !== pegang) return;
      pegang = null;
      k.classList.remove('digenggam');
      const jauh = Math.hypot(dx, dy), dari = k.style.transform || 'none', diterima = lepas(...tengah(k), jauh);
      dx = dy = 0; posisi();
      if (diterima || jauh < 12) return;
      Suara.bunyi('balik');
      gerak(k, [{ transform: dari }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.3,1.3,.5,1)' });
    };
    k.addEventListener('pointerup', selesai);
    k.addEventListener('pointercancel', selesai);
  }

  // ---------- Ruang dan tugas ----------
  const WARNA = ['#F0413A', '#FFC62E', '#12A05C', '#1F6FEB', '#FF7FB0', '#FF7A1F'];
  const ruang = {}, daftar = [], tamat = new Set();
  let aktif = null, tirai, asal = null, baruTamat = null;

  function siapkan(nama, { judul, total, warna, gelap, isi }) {
    const el = buat('section', 'layar ruang'), wadah = buat('div', 'isi'), pulang = buat('button', 'bulat pulang', Gambar.pulang);
    const papan = buat('button', 'tugas', `<span class="gambar-tugas"></span><span class="teks-tugas"><span class="kalimat"></span><span class="deret">${`<i>${Gambar.svg(Gambar.bintang, '0 0 100 100')}</i>`.repeat(total)}</span></span>`);
    const gambar = $('.gambar-tugas', papan), kalimat = $('.kalimat', papan), deret = [...papan.querySelectorAll('i')];
    el.id = nama; el.hidden = true; el.tabIndex = -1;
    el.setAttribute('aria-label', judul);
    pulang.setAttribute('aria-label', 'Kembali ke odong-odong');
    kalimat.setAttribute('aria-live', 'polite');
    el.append(pulang, papan, wadah);
    $('#ruang').append(el);

    const jam = new Set();
    let ucapan = '', diamSejak, ingatan = 0, permainan;
    const r = {
      nama, warna, gelap, el, isi: wadah, total, bintang: 0, sibuk: false,
      // Semua penunda milik ruang ikut batal ketika ruang ditutup.
      nanti(fn, ms) { const id = setTimeout(() => { jam.delete(id); fn(); }, ms); jam.add(id); return id; },
      batal(id) { clearTimeout(id); jam.delete(id); },
      gambarTugas(html) { gambar.innerHTML = html; },
      tugas(t) {
        ucapan = t.ucap;
        r.gambarTugas(t.gambar);
        kalimat.textContent = t.kata;
        gerak(papan, [{ transform: 'scale(.8)' }, { transform: 'scale(1)' }], { duration: 360, easing: 'cubic-bezier(.3,1.7,.5,1)' });
        Suara.ucap(t.awalan ? `${t.awalan} ${ucapan}` : ucapan, t.jeda ?? 250);
        ingatan = 0;
        r.sentuh();
      },
      ulang() { Suara.ucap(ucapan); permainan.petunjuk?.(); lompat(papan); },
      // Setelah lama diam, tugas diingatkan dengan lembut, paling banyak tiga kali.
      sentuh() {
        r.batal(diamSejak);
        if (ingatan < 3) diamSejak = r.nanti(() => { if (!r.sibuk) { ingatan++; r.ulang(); } r.sentuh(); }, 9000);
      },
      berhasil(pujian, { jeda = 0, tunggu = 2600 } = {}) {
        if (r.sibuk) return;
        r.sibuk = true;
        const b = deret[r.bintang++];
        Suara.ucap(pujian, jeda);
        r.nanti(() => {
          b.classList.add('dapat');
          gerak(b, [{ transform: 'translateY(26vh) scale(5) rotate(-200deg)' }, { transform: 'scale(1.5)', offset: .8 }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.3,.7,.4,1)' });
          Suara.bunyi('bintang');
        }, 350);
        r.nanti(() => {
          if (r.bintang >= total) return pawai(r);
          r.sibuk = false;
          permainan.lanjut();
        }, tunggu);
      },
      buka() { r.bintang = 0; r.sibuk = false; deret.forEach((d) => d.classList.remove('dapat')); permainan.mulai?.(); permainan.lanjut(); },
      tutup() { jam.forEach(clearTimeout); jam.clear(); permainan.berhenti?.(); $('#pawai').hidden = true; },
      tombol(k) { permainan.tombol(k); },
    };
    permainan = isi(r, wadah);
    ketuk(pulang, () => { Suara.bunyi('klakson'); location.hash = ''; });
    ketuk(papan, () => r.ulang());
    el.addEventListener('pointerdown', () => { ingatan = 0; r.sentuh(); }, true);
    ruang[nama] = r;

    const g = buat('button', 'gerbong', Gambar.gerbong(nama, warna, gelap));
    g.setAttribute('aria-label', judul);
    ketuk(g, (x, y) => { if (aktif) return; asal = { x, y }; Suara.bunyi('klakson'); lompat(g); location.hash = nama; });
    $('.kereta').append(g);
    daftar.push({ nama, g });
  }

  // Semua tugas satu gerbong selesai: odong-odong lewat, lalu pulang.
  function pawai(r) {
    const p = $('#pawai'), k = $('.rombongan', p);
    p.style.background = r.warna;
    k.innerHTML = Gambar.kepala + Gambar.gerbong(r.nama, r.warna, r.gelap);
    p.hidden = false;
    Suara.bunyi('klakson'); r.nanti(() => Suara.bunyi('hore'), 500);
    Suara.ucap('Hore! Semua tugas selesai!', 900);
    k.animate([{ transform: 'translateX(100vw)' }, { transform: 'translateX(0)', offset: .35, easing: 'linear' }, { transform: 'translateX(-4vw)', offset: .7, easing: 'ease-in' }, { transform: 'translateX(-130vw)' }], { duration: tenang.matches ? 1 : 4600, easing: 'ease-out' });
    for (let i = 0; i < 5; i++) r.nanti(() => serpih(innerWidth * (.15 + Math.random() * .7), innerHeight * (.15 + Math.random() * .3), WARNA, 14, 200), 500 + i * 600);
    baruTamat = r.nama;
    r.nanti(() => { asal = null; location.hash = ''; }, 4400);
  }

  function tandai() {
    daftar.forEach(({ nama, g }) => g.classList.toggle('selesai', tamat.has(nama)));
    const berikut = daftar.find((d) => !tamat.has(d.nama));
    daftar.forEach((d) => d.g.classList.toggle('ajak', d === berikut));
  }
  function pulangBawaBintang() {
    const nama = baruTamat, { g } = daftar.find((d) => d.nama === nama);
    baruTamat = null;
    setTimeout(() => {
      if (aktif) return;
      tamat.add(nama); tandai();
      const p = $('.piala', g);
      gerak(p, [{ transform: 'translateY(-160px) scale(2.2) rotate(-180deg)', opacity: 0 }, { transform: 'scale(1.25)', opacity: 1, offset: .75 }, { transform: 'none' }], { duration: 800, easing: 'cubic-bezier(.3,.7,.4,1)' });
      Suara.bunyi('bintang'); lompat(g);
      if (tamat.size === daftar.length) setTimeout(pesta, 1100);
    }, 480);
  }
  function pesta() {
    if (aktif) return;
    Suara.bunyi('hore'); Suara.ucap('Hebat sekali! Semua gerbong dapat bintang!', 800);
    daftar.forEach(({ g }, i) => [0, 900, 1800].forEach((t) => setTimeout(() => { if (!aktif) { lompat(g); serpih(...tengah(g), WARNA, 8, 160); } }, t + i * 130)));
  }

  // Alamat (#balon, #musik, ...) menentukan ruang, jadi tombol kembali perangkat pulang ke odong-odong, bukan keluar.
  function pindah() {
    const tujuan = location.hash.slice(1), baru = Object.hasOwn(ruang, tujuan) ? tujuan : null;
    if (baru === aktif) return;
    tirai?.finish();
    const lama = aktif && ruang[aktif];
    aktif = baru;
    Suara.diam();
    document.querySelectorAll('.sebut').forEach((e) => e.remove());
    $('#kampung').inert = !!baru;
    let titik = asal;
    if (!titik) { const d = daftar.find((x) => x.nama === (baru || lama?.nama)); const [x, y] = tengah(d.g); titik = { x, y }; }
    const R = Math.hypot(innerWidth, innerHeight), bulat = (j) => ({ clipPath: `circle(${j}px at ${titik.x}px ${titik.y}px)` });
    if (lama) {
      lama.tutup();
      if (baru) lama.el.hidden = true;
      else {
        tirai = gerak(lama.el, [bulat(R), bulat(0)], { duration: 420, easing: 'ease-in' });
        tirai.onfinish = () => { if (ruang[aktif] !== lama) lama.el.hidden = true; };
      }
    }
    if (baru) {
      if (tamat.size === daftar.length) { tamat.clear(); tandai(); } // putaran baru setelah pesta
      baruTamat = null;
      const r = ruang[baru];
      r.el.hidden = false; r.buka(); r.el.focus({ preventScroll: true });
      if (!lama) tirai = gerak(r.el, [bulat(0), bulat(R)], { duration: 520, easing: 'ease-in' });
    } else {
      if (lama) daftar.find((d) => d.nama === lama.nama).g.focus({ preventScroll: true });
      asal = null;
      if (baruTamat) pulangBawaBintang();
    }
  }

  // ---------- Kampung ----------
  const kampung = $('#kampung');
  $('.langit').innerHTML = Gambar.kerlip + Gambar.layang('#F0413A', '#fff') + Gambar.layang('#1F6FEB', '#FF7FB0') + Gambar.layang('#12A05C', '#fff');
  $('.pemandangan').innerHTML = Gambar.kampung;
  const kepala = buat('button', 'kepala', Gambar.kepala);
  kepala.setAttribute('aria-label', 'Klakson');
  const klakson = () => {
    Suara.bunyi('klakson'); lompat(kepala);
    const d = daftar.find((x) => !tamat.has(x.nama));
    if (d) { Suara.ucap('Ayo naik! Pilih gerbong.', 450); setTimeout(() => { if (!aktif) lompat(d.g); }, 500); }
  };
  ketuk(kepala, klakson);
  $('.kereta').append(kepala);

  const surya = $('#surya');
  surya.innerHTML = Gambar.matahari + Gambar.rembulan;
  const aturMalam = (malam) => { kampung.classList.toggle('malam', malam); surya.setAttribute('aria-label', malam ? 'Bulan, ketuk supaya siang' : 'Matahari, ketuk supaya malam'); };
  const jamKini = new Date().getHours();
  aturMalam(jamKini >= 18 || jamKini < 5);
  ketuk(surya, () => {
    const malam = !kampung.classList.contains('malam');
    aturMalam(malam);
    Suara.bunyi('bintang'); Suara.ucap(malam ? 'Malam. Ada bulan!' : 'Siang. Ada matahari!', 350);
    gerak(surya, [{ transform: 'translateY(70vh)' }, { transform: 'none' }], { duration: 700, easing: 'cubic-bezier(.3,1.3,.5,1)' });
  });

  // Setiap sentuhan dibalas, juga di tempat kosong.
  addEventListener('pointerdown', (e) => { if (e.button || e.target.closest?.('#penuh')) return; riak(e.clientX, e.clientY); Suara.bunyi('plop'); });
  // Anak kecil suka memukul papan ketik: huruf dan angka apa pun ikut memainkan ruang yang terbuka.
  addEventListener('keydown', (e) => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1 || e.key === ' ') return;
    if (aktif) { ruang[aktif].sentuh(); ruang[aktif].tombol(e.key); } else klakson();
  });
  ['contextmenu', 'gesturestart', 'dragstart', 'dblclick'].forEach((j) => addEventListener(j, (e) => e.preventDefault()));
  document.addEventListener('visibilitychange', () => { if (document.hidden) Suara.diam(); });

  const penuh = $('#penuh');
  if (document.fullscreenEnabled) {
    penuh.hidden = false;
    penuh.addEventListener('click', () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}));
  }

  function mulai() { tandai(); addEventListener('hashchange', pindah); pindah(); }
  return { siapkan, mulai, tenang, acak, pilih, tengah, buat, ketuk, gerak, lompat, geleng, riak, serpih, kata, seret };
})();
