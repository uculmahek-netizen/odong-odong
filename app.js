(() => {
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

  const ruang = {};
  function siapkan(nama, isi) {
    const el = document.getElementById(nama), kata = buat('div', 'kata'), pulang = buat('button', 'bulat pulang', Gambar.pulang);
    kata.setAttribute('aria-live', 'polite');
    pulang.setAttribute('aria-label', 'Kembali ke odong-odong');
    ketuk(pulang, () => { Suara.bunyi('klakson'); location.hash = ''; });
    el.prepend(pulang, kata);
    const tulis = (t) => { kata.textContent = t; if (t) gerak(kata, [{ transform: 'scale(.6)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'cubic-bezier(.3,1.7,.5,1)' }); };
    ruang[nama] = { el, tulis, mulai() {}, berhenti() {}, tombol() {}, ...isi($('.isi', el), tulis) };
  }

  // ---------- Ciluk-ba ----------
  siapkan('ciluk-ba', (isi, tulis) => {
    const daftar = [['kucing', 'Kucing', 'gentong'], ['sapi', 'Sapi', 'semak'], ['ayam', 'Ayam', 'keranjang'], ['kambing', 'Kambing', 'semak'], ['bebek', 'Bebek', 'keranjang'], ['katak', 'Katak', 'gentong']];
    const kotak = buat('div', 'sembunyi');
    const pintu = daftar.map(([id, nama, tutup]) => {
      const b = buat('button', '', Gambar.svg(`<g class="hewan">${Gambar.hewan[id]}</g>${Gambar.tutup[tutup]}`, '0 0 200 200'));
      b.setAttribute('aria-label', nama);
      let waktu;
      const buka = () => {
        clearTimeout(waktu);
        b.classList.remove('muncul', 'intip');
        b.getBoundingClientRect(); // mengulang animasi bila diketuk lagi
        b.classList.add('muncul');
        Suara.bunyi(id);
        Suara.ucap(nama, 1050);
        tulis(nama);
        waktu = setTimeout(() => b.classList.remove('muncul'), 3200);
      };
      ketuk(b, buka);
      kotak.append(b);
      return { b, buka, tutup() { clearTimeout(waktu); b.classList.remove('muncul', 'intip'); } };
    });
    isi.append(kotak);
    let intip;
    return {
      mulai() {
        intip = setInterval(() => {
          const p = pilih(pintu);
          if (p.b.classList.contains('muncul')) return;
          p.b.classList.add('intip');
          setTimeout(() => p.b.classList.remove('intip'), 900);
        }, 2200);
      },
      berhenti() { clearInterval(intip); pintu.forEach((p) => p.tutup()); },
      tombol() { pilih(pintu).buka(); },
    };
  });

  // ---------- Balon ----------
  siapkan('balon', (isi, tulis) => {
    const warna = [['Merah', '#F0413A'], ['Kuning', '#FFC62E'], ['Hijau', '#12A05C'], ['Biru', '#1F4FD8'], ['Ungu', '#7A3FD0'], ['Putih', '#FFFFFF']];
    [[8, 24], [58, 40], [22, 70]].forEach(([x, y]) => { const a = buat('div', 'awan'); a.style.left = x + '%'; a.style.top = y + '%'; isi.append(a); });
    let balon = [], jalan = 0, lalu = 0, tas = [];
    const ukuran = () => Math.max(110, Math.min(isi.clientWidth, isi.clientHeight) * .26);
    const banyak = () => Math.max(5, Math.min(9, Math.round(isi.clientWidth * isi.clientHeight / (ukuran() ** 2 * 3.6))));

    function tambah(awal) {
      if (!tas.length) tas = acak(warna);
      const [nama, w] = tas.pop(), b = buat('button', 'balon', Gambar.svg(Gambar.isiBalon(w, w === '#FFFFFF' ? '#9CCBEA' : '#fff'), '0 0 100 150'));
      const besar = ukuran() * (.9 + Math.random() * .3), L = isi.clientWidth, T = isi.clientHeight;
      b.style.setProperty('--besar', besar + 'px');
      b.setAttribute('aria-label', 'Balon ' + nama.toLowerCase());
      // Lajur paling lengang dipilih supaya balon tidak menumpuk.
      const lajur = Math.max(2, Math.floor(L / (besar * 1.05))), isiLajur = Array(lajur).fill(0);
      balon.forEach((o) => { isiLajur[Math.min(lajur - 1, Math.floor((o.x + o.besar / 2) / L * lajur))] += o.y > T * .4 ? 2 : 1; });
      const sepi = Math.min(...isiLajur), k = pilih(isiLajur.flatMap((n, i) => n === sepi ? [i] : []));
      const o = { b, besar, x: (k + .5) * L / lajur - besar / 2, y: awal || tenang.matches ? T * (.2 + Math.random() * .5) : T + Math.random() * T * .25, v: T * (.07 + Math.random() * .04), f: Math.random() * 6 };
      o.letus = (x, y) => {
        if (o.mati) return;
        o.mati = true;
        const [cx, cy] = tengah(b);
        serpih(cx, cy, w, 12, besar * .9);
        riak(x ?? cx, y ?? cy);
        Suara.bunyi('letus');
        Suara.ucap(nama, 160);
        tulis(nama);
        b.remove();
        balon = balon.filter((q) => q !== o);
        tambah();
      };
      ketuk(b, o.letus);
      balon.push(o);
      isi.append(b);
      gambar(o, 0);
    }
    const gambar = (o, t) => { o.b.style.transform = `translate(${o.x + Math.sin(t / 1100 + o.f) * 14}px, ${o.y}px) rotate(${Math.sin(t / 900 + o.f) * 4}deg)`; };
    function putaran(t) {
      const dt = Math.min(.05, (t - lalu) / 1000); lalu = t;
      if (!tenang.matches) [...balon].forEach((o) => {
        o.y -= o.v * dt;
        gambar(o, t);
        if (o.y < -o.besar * 1.6) { o.mati = true; o.b.remove(); balon = balon.filter((q) => q !== o); tambah(); }
      });
      jalan = requestAnimationFrame(putaran);
    }
    return {
      mulai() { for (let i = banyak(); i > 0; i--) tambah(true); lalu = performance.now(); jalan = requestAnimationFrame(putaran); },
      berhenti() { cancelAnimationFrame(jalan); balon.forEach((o) => { o.mati = true; o.b.remove(); }); balon = []; },
      tombol() { const ada = balon.filter((o) => o.y < isi.clientHeight * .85 && o.y > -o.besar / 2); if (ada.length) pilih(ada).letus(); },
    };
  });

  // ---------- Bentuk ----------
  siapkan('bentuk', (isi, tulis) => {
    const nama = { lingkaran: 'Lingkaran', kotak: 'Kotak', segitiga: 'Segitiga', bintang: 'Bintang', hati: 'Hati', bulan: 'Bulan' };
    const papan = buat('div', 'papan'), keping = buat('div', 'keping');
    isi.append(papan, keping);
    let sisa = 0, waktu, pertama = true, lubang = {};
    const sebut = (id) => { Suara.ucap(nama[id], 180); tulis(nama[id]); };

    function babak() {
      clearTimeout(waktu);
      papan.replaceChildren(); keping.replaceChildren(); lubang = {}; tulis('');
      const set = pertama ? ['lingkaran', 'kotak', 'segitiga'] : acak(Object.keys(nama)).slice(0, 3);
      pertama = false;
      sisa = set.length;
      acak(set).forEach((id) => { lubang[id] = buat('div', 'tempat', Gambar.svg(Gambar.isiLubang(id), '-4 -4 108 108')); papan.append(lubang[id]); });
      acak(set).forEach((id) => keping.append(satu(id)));
    }

    function satu(id) {
      const t = buat('div', 'tempat'), k = buat('button', 'kep', Gambar.svg(Gambar.isiBentuk(id), '-4 -4 108 108'));
      k.setAttribute('aria-label', nama[id]);
      t.append(k);
      let pegang = null, ax, ay, dx = 0, dy = 0;
      const posisi = () => { k.style.transform = dx || dy ? `translate(${dx}px,${dy}px)` : ''; };

      function masuk() {
        const dari = k.getBoundingClientRect();
        dx = dy = 0; posisi();
        lubang[id].append(k);
        const ke = k.getBoundingClientRect();
        gerak(k, [{ transform: `translate(${dari.left - ke.left}px,${dari.top - ke.top}px)` }, { transform: 'none' }], { duration: 220, easing: 'ease-out' });
        k.classList.add('masuk');
        Suara.bunyi('pas'); sebut(id);
        serpih(...tengah(lubang[id]), Gambar.warnaBentuk[id], 10, ke.width * .8);
        if (--sisa === 0) waktu = setTimeout(selesai, 1100);
      }
      k.addEventListener('pointerdown', (e) => {
        if (e.button) return;
        e.stopPropagation();
        if (k.classList.contains('masuk')) { lompat(k); sebut(id); return; }
        if (pegang !== null) return;
        pegang = e.pointerId; ax = e.clientX; ay = e.clientY;
        try { k.setPointerCapture(pegang); } catch {}
        k.classList.add('digenggam');
        Suara.bunyi('angkat'); sebut(id);
      });
      k.addEventListener('pointermove', (e) => { if (e.pointerId !== pegang) return; dx = e.clientX - ax; dy = e.clientY - ay; posisi(); });
      const lepas = (e) => {
        if (e.pointerId !== pegang) return;
        pegang = null;
        k.classList.remove('digenggam');
        const [x, y] = tengah(k), [lx, ly] = tengah(lubang[id]);
        if (Math.hypot(x - lx, y - ly) < k.offsetWidth * .62) return masuk();
        const geser = Math.hypot(dx, dy), dari = k.style.transform || 'none';
        dx = dy = 0; posisi();
        if (geser > 12) { Suara.bunyi('balik'); gerak(k, [{ transform: dari }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.3,1.3,.5,1)' }); }
        gerak(lubang[id], [{ transform: 'none' }, { transform: 'scale(1.14)' }, { transform: 'none' }], { duration: 500, iterations: 2, easing: 'ease-in-out' });
      };
      k.addEventListener('pointerup', lepas);
      k.addEventListener('pointercancel', lepas);
      k.addEventListener('click', (e) => { if (e.detail === 0 && !k.classList.contains('masuk')) masuk(); });
      return t;
    }

    function selesai() {
      Suara.bunyi('hore'); Suara.ucap('Hore!', 700); tulis('Hore!');
      [...papan.querySelectorAll('.kep')].forEach((k, i) => setTimeout(() => lompat(k), i * 140));
      serpih(innerWidth / 2, innerHeight * .45, Object.values(Gambar.warnaBentuk), 26, Math.min(innerWidth, innerHeight) * .5);
      waktu = setTimeout(babak, 2600);
    }
    return {
      mulai: babak,
      berhenti() { clearTimeout(waktu); pertama = true; },
      tombol() { const k = pilih([...isi.querySelectorAll('.kep')]); if (k) { Suara.bunyi('angkat'); lompat(k); } },
    };
  });

  // ---------- Musik ----------
  siapkan('musik', (isi, tulis) => {
    const nada = [['Do', 523.25, '#F0413A'], ['Re', 587.33, '#FF7A1F'], ['Mi', 659.25, '#FFC62E'], ['Fa', 698.46, '#7ACB3C'], ['Sol', 783.99, '#12A05C'], ['La', 880, '#35B6F2'], ['Si', 987.77, '#1F6FEB'], ['Do', 1046.5, '#FF7FB0']];
    const g = buat('div', 'gambang');
    const main = (b) => {
      const [n, f, w] = nada[b.dataset.i];
      Suara.bunyi('bilah', f); tulis(n);
      gerak(b, [{ transform: 'none', filter: 'brightness(1)' }, { transform: 'scale(.93)', filter: 'brightness(1.25)' }, { transform: 'none', filter: 'brightness(1)' }], { duration: 300, easing: 'ease-out' });
      serpih(...tengah(b), w, 4, 80);
    };
    const bilah = nada.map(([n, , w], i) => {
      const b = buat('button', 'bilah');
      b.dataset.i = i; b.style.setProperty('--i', i); b.style.setProperty('--w', w);
      b.setAttribute('aria-label', n);
      b.addEventListener('click', (e) => { if (e.detail === 0) main(b); });
      g.append(b);
      return b;
    });
    // Jari boleh menyapu dari bilah ke bilah; setiap jari dilacak sendiri.
    const jari = new Map();
    const kena = (e) => document.elementFromPoint(e.clientX, e.clientY)?.closest('.bilah') || null;
    g.addEventListener('pointerdown', (e) => { const b = kena(e); if (!b || e.button) return; e.stopPropagation(); b.releasePointerCapture?.(e.pointerId); jari.set(e.pointerId, b); main(b); });
    addEventListener('pointermove', (e) => { if (!jari.has(e.pointerId)) return; const b = kena(e); if (b !== jari.get(e.pointerId)) { jari.set(e.pointerId, b); if (b) main(b); } });
    ['pointerup', 'pointercancel'].forEach((j) => addEventListener(j, (e) => jari.delete(e.pointerId)));
    isi.append(g);
    return { berhenti() { jari.clear(); }, tombol(k) { main(k >= '1' && k <= '8' ? bilah[k - 1] : bilah[k.charCodeAt(0) % 8]); } };
  });

  // ---------- Kampung ----------
  const kampung = $('#kampung'), kereta = $('.kereta');
  $('.langit').innerHTML = Gambar.layang('#F0413A', '#fff') + Gambar.layang('#1F6FEB', '#FF7FB0') + Gambar.layang('#12A05C', '#fff');
  $('.pemandangan').innerHTML = Gambar.kampung;
  const kepala = buat('button', 'kepala', Gambar.kepala);
  kepala.setAttribute('aria-label', 'Klakson');
  const klakson = () => { Suara.bunyi('klakson'); lompat(kepala); };
  ketuk(kepala, klakson);
  kereta.append(kepala);
  let asal = null;
  [['ciluk-ba', 'Ciluk-ba', '#12A05C', '#0B7743'], ['balon', 'Balon', '#1F6FEB', '#154FAE'], ['bentuk', 'Bentuk', '#FF7FB0', '#D94F86'], ['musik', 'Musik', '#7A4BE0', '#5230A8']].forEach(([id, nama, w, gelap]) => {
    const b = buat('button', 'gerbong', Gambar.gerbong(id, w, gelap));
    b.setAttribute('aria-label', nama);
    ketuk(b, (x, y) => { if (aktif) return; asal = { b, x, y }; Suara.bunyi('klakson'); lompat(b); location.hash = id; });
    kereta.append(b);
  });

  // Alamat (#balon, #musik, ...) menentukan ruang, jadi tombol kembali perangkat pulang ke odong-odong, bukan keluar.
  let aktif = null, tirai;
  function pindah() {
    const tujuan = location.hash.slice(1), baru = Object.hasOwn(ruang, tujuan) ? tujuan : null;
    if (baru === aktif) return;
    tirai?.finish();
    const lama = aktif && ruang[aktif];
    aktif = baru;
    Suara.diam();
    const titik = asal || { x: innerWidth / 2, y: innerHeight / 2 }, R = Math.hypot(innerWidth, innerHeight);
    const bulat = (r) => ({ clipPath: `circle(${r}px at ${titik.x}px ${titik.y}px)` });
    if (lama) {
      lama.berhenti();
      if (baru) lama.el.hidden = true;
      else {
        tirai = gerak(lama.el, [bulat(R), bulat(0)], { duration: 420, easing: 'ease-in' });
        tirai.onfinish = () => { if (ruang[aktif] !== lama) lama.el.hidden = true; };
      }
    }
    kampung.inert = !!baru;
    if (baru) {
      const r = ruang[baru];
      r.el.hidden = false; r.tulis(''); r.mulai(); r.el.focus({ preventScroll: true });
      if (!lama) tirai = gerak(r.el, [bulat(0), bulat(R)], { duration: 520, easing: 'ease-in' });
    } else { asal?.b.focus({ preventScroll: true }); asal = null; }
  }
  addEventListener('hashchange', pindah);
  pindah();

  // Setiap sentuhan dibalas, juga di tempat kosong.
  addEventListener('pointerdown', (e) => { if (e.button || e.target.closest?.('#penuh')) return; riak(e.clientX, e.clientY); Suara.bunyi('plop'); });
  // Anak kecil suka memukul papan ketik: huruf dan angka apa pun ikut memainkan ruang yang terbuka.
  addEventListener('keydown', (e) => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1 || e.key === ' ') return;
    aktif ? ruang[aktif].tombol(e.key) : klakson();
  });
  ['contextmenu', 'gesturestart', 'dragstart', 'dblclick'].forEach((j) => addEventListener(j, (e) => e.preventDefault()));
  document.addEventListener('visibilitychange', () => { if (document.hidden) Suara.diam(); });

  const penuh = $('#penuh');
  if (document.fullscreenEnabled) {
    penuh.hidden = false;
    penuh.addEventListener('click', () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}));
  }
})();
