// Enam gerbong. Tidak ada yang bisa kalah: jawaban lain tetap dibalas, lalu tugasnya disebut lagi.
(() => {
  const { siapkan, tenang, acak, pilih, tengah, buat, ketuk, gerak, lompat, geleng, riak, serpih, kata, seret } = Main;
  const NAMA = { kucing: 'Kucing', sapi: 'Sapi', ayam: 'Ayam', kambing: 'Kambing', bebek: 'Bebek', katak: 'Katak' };
  const kecil = (s) => s.toLowerCase();
  const potret = (id) => Gambar.svg(Gambar.hewan[id], '20 0 160 140');

  // ---------- Ciluk-ba: cari hewan yang diminta ----------
  siapkan('ciluk-ba', {
    judul: 'Ciluk-ba', total: 5, warna: '#12A05C', gelap: '#0B7743',
    isi(r, isi) {
      const tempat = { kucing: 'gentong', sapi: 'semak', ayam: 'keranjang', kambing: 'semak', bebek: 'keranjang', katak: 'gentong' };
      const kotak = buat('div', 'sembunyi'), pintu = {};
      let urutan = [], cari = null, intip;
      isi.append(buat('div', 'latar', Gambar.kebun), kotak);

      Object.keys(NAMA).forEach((id) => {
        const b = buat('button', '', Gambar.svg(`<clipPath id="tanah-${id}"><path d="M-40-40h280v238h-280z"/></clipPath><g clip-path="url(#tanah-${id})"><g class="hewan"><g class="goyang">${Gambar.hewan[id]}</g></g></g>${Gambar.tutup[tempat[id]]}`, '0 0 200 200'));
        b.setAttribute('aria-label', NAMA[id]);
        let waktu;
        const buka = () => {
          r.batal(waktu);
          b.classList.remove('muncul', 'intip');
          b.getBoundingClientRect(); // mengulang animasi bila diketuk lagi
          b.classList.add('muncul');
          Suara.bunyi(id); kata(b, NAMA[id]);
          waktu = r.nanti(() => b.classList.remove('muncul'), 2800);
          if (r.sibuk) return;
          if (id !== cari) return Suara.ucap(`Ini ${NAMA[id]}. Mana ${NAMA[cari]}?`, 950);
          geleng(b.querySelector('.goyang'));
          serpih(...tengah(b), ['#FFC62E', '#fff'], 10, 150);
          r.berhasil(`Ciluk, ba! Ini ${NAMA[id]}. Pintar!`, { jeda: 950, tunggu: 3900 });
        };
        ketuk(b, buka);
        pintu[id] = { b, buka };
      });
      const mengintip = (id, lama = 900) => { const { b } = pintu[id]; if (b.classList.contains('muncul')) return; b.classList.add('intip'); r.nanti(() => b.classList.remove('intip'), lama); };
      return {
        mulai() {
          acak(Object.keys(pintu)).forEach((id) => kotak.append(pintu[id].b));
          urutan = acak(Object.keys(pintu)).slice(0, 5);
          intip = setInterval(() => mengintip(pilih(Object.keys(pintu))), 2600);
        },
        lanjut() { cari = urutan.pop(); r.tugas({ gambar: potret(cari), kata: `Cari ${kecil(NAMA[cari])}`, ucap: `Cari ${NAMA[cari]}!` }); },
        petunjuk() { mengintip(cari, 1600); lompat(pintu[cari].b); },
        berhenti() { clearInterval(intip); Object.values(pintu).forEach(({ b }) => b.classList.remove('muncul', 'intip')); },
        tombol() { pilih(Object.values(pintu)).buka(); },
      };
    },
  });

  // ---------- Balon: letuskan warna yang diminta sambil berhitung ----------
  siapkan('balon', {
    judul: 'Balon', total: 4, warna: '#1F6FEB', gelap: '#154FAE',
    isi(r, isi) {
      const WARNA = { Merah: '#F0413A', Kuning: '#FFC62E', Hijau: '#12A05C', Biru: '#1F4FD8', Ungu: '#7A3FD0', Putih: '#FFFFFF' };
      const ANGKA = ['Satu', 'Dua', 'Tiga'];
      const lukis = (nama) => Gambar.svg(Gambar.isiBalon(WARNA[nama], nama === 'Putih' ? '#9CCBEA' : '#fff'), '0 0 100 150');
      const lukisKecil = (nama) => Gambar.svg(Gambar.isiBalon(WARNA[nama], nama === 'Putih' ? '#9CCBEA' : '#fff') + (nama === 'Putih' ? '<ellipse cx="50" cy="50" rx="41" ry="47" fill="none" stroke="#9CCBEA" stroke-width="5"/>' : ''), '4 0 92 112');
      [[8, 24], [58, 40], [22, 70]].forEach(([x, y]) => { const a = buat('div', 'awan'); a.style.left = x + '%'; a.style.top = y + '%'; isi.append(a); });
      isi.append(buat('div', 'bukit'));
      let balon = [], jalan = 0, lalu = 0, tas = [], urutan = [], minta = null, butuh = 0, dapat = 0;
      const ukuran = () => Math.max(110, Math.min(isi.clientWidth, isi.clientHeight) * .26);
      const banyak = () => Math.max(5, Math.min(9, Math.round(isi.clientWidth * isi.clientHeight / (ukuran() ** 2 * 3.6))));
      const jumlah = (nama) => balon.filter((o) => o.nama === nama).length;

      function tambah(tinggi, paksa) {
        if (!tas.length) tas = acak(Object.keys(WARNA));
        const nama = paksa || (minta && jumlah(minta) < 2 ? minta : tas.pop()), b = buat('button', 'balon', lukis(nama));
        const besar = ukuran() * (.9 + Math.random() * .3), L = isi.clientWidth, T = isi.clientHeight;
        b.style.setProperty('--besar', besar + 'px');
        b.setAttribute('aria-label', 'Balon ' + kecil(nama));
        // Dari beberapa titik acak dipilih yang paling jauh dari balon lain supaya tidak menumpuk.
        const calon = Array.from({ length: 24 }, () => {
          const x = Math.random() * (L - besar), y = tinggi || tenang.matches ? T * (.18 + Math.random() * .5) : T + Math.random() * T * .25;
          return { x, y, luang: Math.min(1e4, ...balon.map((o) => Math.hypot(o.x + o.besar / 2 - x - besar / 2, (o.y - y) * .8))) };
        });
        const { x: kiri, y: atas } = calon.reduce((a, c) => c.luang > a.luang ? c : a);
        const o = { b, nama, besar, x: kiri, y: atas, v: T * (.065 + Math.random() * .02), f: Math.random() * 6 };
        o.letus = (x, y) => {
          if (o.mati) return;
          const [cx, cy] = tengah(b);
          kata(b, nama);
          buang(o);
          serpih(cx, cy, WARNA[nama], 12, besar * .9);
          riak(x ?? cx, y ?? cy);
          Suara.bunyi('letus');
          if (r.sibuk || nama !== minta) Suara.ucap(nama, 160);
          else {
            r.gambarTugas(deret(++dapat));
            const hitung = butuh > 1 ? ANGKA[dapat - 1] : nama;
            dapat === butuh ? r.berhasil(`${hitung}! Hebat!`, { jeda: 160 }) : Suara.ucap(hitung + '!', 160);
          }
          isiUlang();
        };
        ketuk(b, o.letus);
        balon.push(o);
        isi.append(b);
        gambar(o, 0);
      }
      const deret = (n) => Array.from({ length: butuh }, (_, i) => `<span class="${i < n ? 'sudah' : ''}">${lukisKecil(minta)}</span>`).join('');
      const buang = (o) => { o.mati = true; o.b.remove(); balon = balon.filter((q) => q !== o); };
      const isiUlang = () => { while (balon.length < banyak() || (minta && !r.sibuk && jumlah(minta) < butuh - dapat)) tambah(false); };
      const gambar = (o, t) => { o.b.style.transform = `translate(${o.x + Math.sin(t / 1100 + o.f) * 14}px, ${o.y}px) rotate(${Math.sin(t / 900 + o.f) * 4}deg)`; };
      function putaran(t) {
        const dt = Math.min(.05, (t - lalu) / 1000); lalu = t;
        if (!tenang.matches) [...balon].forEach((o) => {
          o.y -= o.v * dt;
          gambar(o, t);
          if (o.y < -o.besar * 1.6) { buang(o); isiUlang(); }
        });
        jalan = requestAnimationFrame(putaran);
      }
      const terlihat = () => balon.filter((o) => o.y < isi.clientHeight * .85 && o.y > -o.besar / 2);
      return {
        mulai() { urutan = acak(Object.keys(WARNA)); minta = null; for (let i = banyak(); i > 0; i--) tambah(true); lalu = performance.now(); jalan = requestAnimationFrame(putaran); },
        lanjut() {
          minta = urutan.pop(); butuh = [1, 2, 3, 3][r.bintang]; dapat = 0;
          while (terlihat().filter((o) => o.nama === minta).length < butuh) tambah(true, minta);
          const n = butuh > 1 ? butuh + ' ' : '', sebut = butuh > 1 ? kecil(ANGKA[butuh - 1]) + ' ' : '';
          r.tugas({ gambar: deret(0), kata: `Letuskan ${n}balon ${kecil(minta)}`, ucap: `Letuskan ${sebut}balon ${kecil(minta)}!` });
        },
        petunjuk() { balon.filter((o) => o.nama === minta).forEach((o) => gerak(o.b.firstChild, [{ transform: 'none' }, { transform: 'scale(1.18)' }, { transform: 'none' }], { duration: 500, iterations: 3, easing: 'ease-in-out' })); },
        berhenti() { cancelAnimationFrame(jalan); [...balon].forEach(buang); minta = null; },
        tombol() { const ada = terlihat(); if (ada.length) pilih(ada).letus(); },
      };
    },
  });

  // ---------- Bentuk: pasang ke lubangnya ----------
  siapkan('bentuk', {
    judul: 'Bentuk', total: 3, warna: '#FF7FB0', gelap: '#D94F86',
    isi(r, isi) {
      const BENTUK = { lingkaran: 'Lingkaran', kotak: 'Kotak', segitiga: 'Segitiga', bintang: 'Bintang', hati: 'Hati', bulan: 'Bulan' };
      const papan = buat('div', 'papan'), keping = buat('div', 'keping');
      isi.append(papan, keping);
      let lubang = {}, sisa = {}, set = [];
      const minta = (awalan, jeda) => {
        const id = set.find((x) => sisa[x]);
        r.tugas({ gambar: Gambar.svg(Gambar.isiBentuk(id), '-4 -4 108 108'), kata: `Pasang ${kecil(BENTUK[id])}`, ucap: `Pasang ${kecil(BENTUK[id])}!`, awalan, jeda });
      };

      function satu(id) {
        const t = buat('div', 'tempat'), k = buat('button', 'kep', Gambar.svg(Gambar.isiBentuk(id), '-4 -4 108 108'));
        k.setAttribute('aria-label', BENTUK[id]);
        t.append(k);
        const terpasang = () => !sisa[id];
        function masuk() {
          const dari = k.getBoundingClientRect();
          k.style.transform = '';
          lubang[id].append(k);
          const ke = k.getBoundingClientRect();
          gerak(k, [{ transform: `translate(${dari.left - ke.left}px,${dari.top - ke.top}px)` }, { transform: 'none' }], { duration: 220, easing: 'ease-out' });
          k.classList.add('masuk');
          delete sisa[id];
          Suara.bunyi('pas'); kata(lubang[id], BENTUK[id]);
          serpih(...tengah(lubang[id]), Gambar.warnaBentuk[id], 10, ke.width * .8);
          if (Object.keys(sisa).length) return minta('Pas!', 300);
          [...papan.querySelectorAll('.kep')].forEach((q, i) => r.nanti(() => lompat(q), 500 + i * 140));
          r.berhasil('Pas semua! Hebat!', { jeda: 300, tunggu: 3000 });
        }
        seret(k, {
          boleh: () => !terpasang(),
          mulai() { Suara.bunyi('angkat'); Suara.ucap(BENTUK[id], 150); kata(k, BENTUK[id]); },
          lepas(x, y) {
            const [lx, ly] = tengah(lubang[id]);
            if (Math.hypot(x - lx, y - ly) < k.offsetWidth * .62) { masuk(); return true; }
            gerak(lubang[id], [{ transform: 'none' }, { transform: 'scale(1.14)' }, { transform: 'none' }], { duration: 500, iterations: 2, easing: 'ease-in-out' });
            return false;
          },
        });
        k.addEventListener('pointerdown', (e) => { if (!terpasang() || e.button) return; e.stopPropagation(); lompat(k); Suara.bunyi('angkat'); Suara.ucap(BENTUK[id], 150); kata(k, BENTUK[id]); });
        k.addEventListener('click', (e) => { if (e.detail === 0 && !terpasang()) masuk(); });
        sisa[id] = k;
        return t;
      }
      return {
        lanjut() {
          const lama = ['lingkaran', 'kotak', 'segitiga'], baru = ['bintang', 'hati', 'bulan'];
          set = [acak(lama).slice(0, 2), [...acak(lama).slice(0, 2), pilih(baru)], [pilih(lama), ...acak(baru).slice(0, 2)]][r.bintang];
          set = acak(set); lubang = {}; sisa = {};
          papan.replaceChildren(); keping.replaceChildren();
          acak(set).forEach((id) => { lubang[id] = buat('div', 'tempat', Gambar.svg(Gambar.isiLubang(id), '-4 -4 108 108')); papan.append(lubang[id]); });
          acak(set).forEach((id, i) => { const t = satu(id); keping.append(t); gerak(t, [{ transform: 'translateY(60vh)' }, { transform: 'none' }], { duration: 480, delay: i * 90, fill: 'backwards', easing: 'cubic-bezier(.3,1.3,.5,1)' }); });
          minta();
        },
        petunjuk() { const id = set.find((x) => sisa[x]); if (id) { lompat(sisa[id].firstChild); gerak(lubang[id], [{ transform: 'none' }, { transform: 'scale(1.14)' }, { transform: 'none' }], { duration: 500, iterations: 3 }); } },
        tombol() { const k = pilih([...isi.querySelectorAll('.kep')]); if (k) { Suara.bunyi('angkat'); lompat(k); } },
      };
    },
  });

  // ---------- Makan: beri makanan yang tepat ----------
  siapkan('makan', {
    judul: 'Beri makan', total: 5, warna: '#FF7A1F', gelap: '#C9540B',
    isi(r, isi) {
      const MAKAN = { kucing: 'ikan', sapi: 'rumput', ayam: 'jagung', kambing: 'wortel', bebek: 'cacing', katak: 'lalat' };
      const tamu = buat('div', 'tamu'), meja = buat('div', 'meja'), piring = buat('div', 'piring');
      isi.append(tamu, meja, piring);
      let urutan = [], siapa = null;
      const suap = (k, makan) => {
        if (r.sibuk) return false;
        const hewan = tamu.firstChild;
        if (makan !== MAKAN[siapa]) {
          geleng(hewan);
          Suara.ucap(`Bukan ${makan}. ${NAMA[siapa]} mau ${MAKAN[siapa]}.`, 250);
          return false;
        }
        const [x, y] = tengah(k), [mx, my] = tengah(hewan.querySelector('.mulut')), t = k.style.transform === '' ? '' : k.style.transform;
        k.classList.add('habis');
        gerak(k, [{ transform: t || 'none', opacity: 1 }, { transform: `translate(${mx - x}px,${my - y}px) ${t} scale(.2)`, opacity: 1 }], { duration: 260, easing: 'ease-in' });
        hewan.classList.remove('lapar'); hewan.classList.add('kunyah');
        r.nanti(() => { Suara.bunyi('kunyah'); [0, 260, 520, 780].forEach((d) => r.nanti(() => serpih(mx, my, ['#FFC62E', '#fff', '#35B24A'], 4, 70), d)); }, 220);
        r.nanti(() => { hewan.classList.remove('kunyah'); lompat(hewan); Suara.bunyi(siapa); }, 1500);
        r.berhasil(`Nyam, nyam! ${NAMA[siapa]} kenyang.`, { jeda: 2500, tunggu: 4700 });
        return true;
      };
      return {
        mulai() { urutan = acak(Object.keys(MAKAN)).slice(0, 5); },
        lanjut() {
          siapa = urutan.pop();
          const benar = MAKAN[siapa], pilihan = acak([benar, ...acak(Object.values(MAKAN).filter((m) => m !== benar)).slice(0, 2)]);
          tamu.innerHTML = Gambar.svg(Gambar.hewan[siapa], '0 0 200 172');
          tamu.firstChild.setAttribute('preserveAspectRatio', 'xMidYMax meet');
          tamu.firstChild.classList.add('lapar');
          gerak(tamu.firstChild, [{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.3,1.3,.5,1)' });
          piring.replaceChildren(...pilihan.map((m) => {
            const t = buat('div', 'tempat'), k = buat('button', 'kep', Gambar.svg(Gambar.makanan[m], '0 0 100 100'));
            k.setAttribute('aria-label', m);
            t.append(k);
            seret(k, {
              boleh: () => !r.sibuk,
              mulai() { Suara.bunyi('angkat'); const M = m[0].toUpperCase() + m.slice(1); Suara.ucap(M, 150); kata(k, M); },
              lepas(x, y, jauh) { const h = tamu.getBoundingClientRect(); return jauh > 12 && x > h.left && x < h.right && y < h.bottom + k.offsetHeight * .25 && y > h.top - 40 && suap(k, m); },
            });
            k.addEventListener('click', (e) => { if (e.detail === 0) suap(k, m); });
            return t;
          }));
          r.tugas({ gambar: Gambar.svg(Gambar.makanan[benar], '0 0 100 100'), kata: `Beri ${kecil(NAMA[siapa])} ${benar}`, ucap: `${NAMA[siapa]} lapar. Beri ${benar}!`, jeda: 500 });
        },
        petunjuk() { const k = [...piring.querySelectorAll('.kep')].find((q) => q.getAttribute('aria-label') === MAKAN[siapa]); if (k) gerak(k.firstChild, [{ transform: 'none' }, { transform: 'translateY(-28%) scale(1.1)' }, { transform: 'none' }], { duration: 650, iterations: 3, easing: 'ease-in-out' }); },
        tombol() { const k = pilih([...piring.querySelectorAll('.kep')]); if (k) { Suara.bunyi('angkat'); lompat(k.firstChild); } },
      };
    },
  });

  // ---------- Mandi: gosok sampai lumpurnya hilang ----------
  siapkan('mandi', {
    judul: 'Mandi', total: 3, warna: '#17AFCB', gelap: '#0C7F96',
    isi(r, isi) {
      const LETAK = [[62, 94], [104, 40], [142, 86], [84, 118], [120, 118], [64, 54], [138, 52], [101, 86]];
      const bilik = buat('button', 'bilik'), spons = buat('div', 'spons', Gambar.svg(Gambar.spons, '0 0 100 100'));
      isi.append(bilik, spons);
      let urutan = [], siapa = null, noda = [], svg, bunyiLalu = 0;
      const jari = new Map();
      const keSvg = (x, y) => { const p = new DOMPoint(x, y).matrixTransform(svg.getScreenCTM().inverse()); return [p.x, p.y]; };
      const taruh = (x, y) => { const b = isi.getBoundingClientRect(); spons.style.left = x - b.left + 'px'; spons.style.top = y - b.top + 'px'; };
      const istirahat = () => { spons.style.left = ''; spons.style.top = ''; };

      function busa(x, y) {
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('cx', x + Math.random() * 24 - 12); c.setAttribute('cy', y + Math.random() * 24 - 12); c.setAttribute('r', 4 + Math.random() * 7);
        c.setAttribute('class', 'busa');
        svg.append(c);
        r.nanti(() => c.remove(), 900);
      }
      function gosok(x, y, kuat) {
        const [sx, sy] = keSvg(x, y);
        let kena = false;
        noda.forEach((n) => {
          if (n.sisa <= 0 || Math.hypot(n.x - sx, n.y - sy) > 27) return;
          kena = true;
          n.sisa -= kuat;
          n.g.setAttribute('transform', `translate(${n.x} ${n.y}) scale(${Math.max(0, .45 + n.sisa * .65)})`);
          n.g.style.opacity = Math.max(0, .3 + n.sisa * .7);
          if (n.sisa <= 0) { n.g.remove(); Suara.bunyi('busa'); for (let i = 0; i < 5; i++) busa(n.x, n.y); }
        });
        const kini = performance.now();
        if (kena && kini - bunyiLalu > 130) { bunyiLalu = kini; Suara.bunyi('gosok'); busa(sx, sy); }
        if (!r.sibuk && noda.length && noda.every((n) => n.sisa <= 0)) bersih();
      }
      function bersih() {
        const h = svg.querySelector('.goyang');
        svg.classList.add('segar');
        r.nanti(() => { geleng(h); Suara.bunyi(siapa); }, 300);
        for (let i = 0; i < 14; i++) r.nanti(() => busa(50 + Math.random() * 100, 30 + Math.random() * 100), i * 60);
        serpih(...tengah(bilik), ['#fff', '#BFEFFA', '#FFC62E'], 14, 220);
        r.berhasil(`Bersih! ${NAMA[siapa]} sudah wangi.`, { jeda: 1500, tunggu: 3900 });
      }
      isi.addEventListener('pointerdown', (e) => {
        if (e.button) return;
        e.stopPropagation();
        jari.set(e.pointerId, [e.clientX, e.clientY]);
        spons.classList.add('dipakai');
        taruh(e.clientX, e.clientY); gosok(e.clientX, e.clientY, .34); Suara.bunyi('plop');
      });
      addEventListener('pointermove', (e) => {
        const p = jari.get(e.pointerId);
        if (!p) return;
        const d = Math.hypot(e.clientX - p[0], e.clientY - p[1]);
        taruh(e.clientX, e.clientY);
        if (d < 6) return;
        // Gerakan cepat dibagi supaya noda di tengah jalur ikut tergosok.
        const n = Math.min(8, Math.ceil(d / 24));
        for (let i = 1; i <= n; i++) gosok(p[0] + (e.clientX - p[0]) * i / n, p[1] + (e.clientY - p[1]) * i / n, Math.min(.2, d / n / 130));
        jari.set(e.pointerId, [e.clientX, e.clientY]);
      });
      ['pointerup', 'pointercancel'].forEach((j) => addEventListener(j, (e) => { if (jari.delete(e.pointerId) && !jari.size) { spons.classList.remove('dipakai'); istirahat(); } }));
      const satuNoda = () => { const n = pilih(noda.filter((q) => q.sisa > 0)); if (!n) return; const p = new DOMPoint(n.x, n.y).matrixTransform(svg.getScreenCTM()); gosok(p.x, p.y, .5); };
      bilik.addEventListener('click', (e) => { if (e.detail === 0) satuNoda(); });
      return {
        mulai() { urutan = acak(Object.keys(NAMA)).slice(0, 3); },
        lanjut() {
          siapa = urutan.pop();
          const letak = acak(LETAK).slice(0, [5, 6, 8][r.bintang]);
          bilik.innerHTML = Gambar.svg(`<clipPath id="air"><path d="M-40-40h280v190h-280z"/></clipPath><g clip-path="url(#air)"><g class="goyang">${Gambar.hewan[siapa]}</g></g>${letak.map(([x, y]) => `<g class="lumpur" transform="translate(${x} ${y}) scale(1.1)">${Gambar.lumpur}</g>`).join('')}${Gambar.bak}`, '0 0 200 206');
          bilik.setAttribute('aria-label', `Gosok ${kecil(NAMA[siapa])}`);
          svg = bilik.firstChild;
          noda = [...svg.querySelectorAll('.lumpur')].map((g, i) => ({ g, x: letak[i][0], y: letak[i][1], sisa: 1 }));
          gerak(bilik, [{ transform: 'translateX(100vw)' }, { transform: 'none' }], { duration: 620, easing: 'cubic-bezier(.3,1.2,.5,1)' });
          r.tugas({ gambar: Gambar.svg(Gambar.spons, '0 0 100 90'), kata: `Mandikan ${kecil(NAMA[siapa])}`, ucap: `${NAMA[siapa]} kotor. Ayo gosok!`, jeda: 500 });
        },
        petunjuk() {
          const n = noda.find((q) => q.sisa > 0);
          if (!n || jari.size) return;
          const p = new DOMPoint(n.x, n.y).matrixTransform(svg.getScreenCTM());
          taruh(p.x, p.y);
          gerak(spons.firstChild, [-22, 22, -22, 22, 0].map((d) => ({ transform: `translateX(${d}px)` })), { duration: 1300, delay: 350 });
          r.nanti(() => { if (!jari.size) istirahat(); }, 1800);
        },
        berhenti() { jari.clear(); istirahat(); spons.classList.remove('dipakai'); },
        tombol: satuNoda,
      };
    },
  });

  // ---------- Musik: ikuti bilah yang menyala. Lagunya lagu rakyat lama yang bebas dipakai. ----------
  siapkan('musik', {
    judul: 'Musik', total: 3, warna: '#7A4BE0', gelap: '#5230A8',
    isi(r, isi) {
      const NADA = [['Do', 523.25, '#F0413A'], ['Re', 587.33, '#FF7A1F'], ['Mi', 659.25, '#FFC62E'], ['Fa', 698.46, '#7ACB3C'], ['Sol', 783.99, '#12A05C'], ['La', 880, '#35B6F2'], ['Si', 987.77, '#1F6FEB'], ['Do', 1046.5, '#FF7FB0']];
      const LAGU = [[2, 1, 0, 1, 2, 2, 2], [0, 0, 4, 4, 5, 5, 4], [0, 1, 2, 0, 0, 1, 2, 0]];
      const g = buat('div', 'gambang');
      let lagu = [], ke = 0, putar = true;
      const bunyikan = (i) => {
        const b = bilah[i], [, f, w] = NADA[i];
        Suara.bunyi('bilah', f);
        gerak(b, [{ transform: 'none', filter: 'brightness(1)' }, { transform: 'scale(.93)', filter: 'brightness(1.25)' }, { transform: 'none', filter: 'brightness(1)' }], { duration: 300, easing: 'ease-out' });
        serpih(...tengah(b), w, 4, 80);
      };
      const padam = () => bilah.forEach((b) => b.classList.remove('menyala'));
      const nyalakan = () => { padam(); bilah[lagu[ke]].classList.add('menyala'); r.gambarTugas(Gambar.svg(Gambar.not(NADA[lagu[ke]][2]), '6 4 82 88')); };
      function main(b) {
        const i = +b.dataset.i;
        bunyikan(i);
        if (putar || r.sibuk || i !== lagu[ke]) return;
        padam();
        if (++ke < lagu.length) return void r.nanti(nyalakan, 160);
        putar = true;
        kata(g, 'Hebat!');
        Suara.ucap('Hebat! Dengar lagunya.', 450);
        lagu.forEach((n, j) => r.nanti(() => bunyikan(n), 2300 + j * 400));
        r.nanti(() => r.berhasil('Bagus sekali!'), 2500 + lagu.length * 400);
      }
      const bilah = NADA.map(([n, , w], i) => {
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
      g.addEventListener('pointerdown', (e) => { const b = kena(e); if (!b || e.button) return; e.stopPropagation(); jari.set(e.pointerId, b); main(b); });
      addEventListener('pointermove', (e) => { if (!jari.has(e.pointerId)) return; const b = kena(e); if (b !== jari.get(e.pointerId)) { jari.set(e.pointerId, b); if (b) main(b); } });
      ['pointerup', 'pointercancel'].forEach((j) => addEventListener(j, (e) => jari.delete(e.pointerId)));
      isi.append(g);
      return {
        lanjut() { lagu = LAGU[r.bintang]; ke = 0; putar = false; r.tugas({ gambar: '', kata: 'Tekan yang menyala', ucap: 'Tekan yang menyala!' }); nyalakan(); },
        petunjuk() { if (!putar) lompat(bilah[lagu[ke]]); },
        berhenti() { jari.clear(); padam(); putar = true; },
        tombol(k) { main(k >= '1' && k <= '8' ? bilah[k - 1] : bilah[k.charCodeAt(0) % 8]); },
      };
    },
  });

  Main.mulai();
})();
