// Semua gambar digambar sendiri sebagai SVG, jadi tidak ada berkas yang diunduh dari luar.
const Gambar = (() => {
  const TINTA = '#2B2A6B';

  const mata = (x1, x2, y, r = 6.5) =>
    `<g class="mata" fill="${TINTA}"><circle cx="${x1}" cy="${y}" r="${r}"/><circle cx="${x2}" cy="${y}" r="${r}"/></g>
     <g class="mata" fill="#fff"><circle cx="${x1 + 2}" cy="${y - 2.4}" r="${r / 3}"/><circle cx="${x2 + 2}" cy="${y - 2.4}" r="${r / 3}"/></g>`;
  const pipi = (x1, x2, y, warna = '#FF7A8A') =>
    `<g fill="${warna}" opacity=".55"><ellipse cx="${x1}" cy="${y}" rx="8" ry="5.5"/><ellipse cx="${x2}" cy="${y}" rx="8" ry="5.5"/></g>`;
  const badan = (warna) => `<path d="M60 210v-88a40 40 0 0 1 80 0v88z" fill="${warna}"/>`;

  // Setiap hewan memakai kotak 200 x 200, kepala di sekitar (100, 74).
  const hewan = {
    kucing: `${badan('#E87F1C')}
      <path d="M54 66 58 20 94 42zM146 66 142 20 106 42z" fill="#FF9F33" stroke="#FF9F33" stroke-width="8" stroke-linejoin="round"/>
      <path d="M62 52 64 30 80 42zM138 52 136 30 120 42z" fill="#FFB9C4"/>
      <ellipse cx="100" cy="76" rx="52" ry="43" fill="#FF9F33"/>
      <path d="M100 36v14M86 38l3 11M114 38l-3 11" stroke="#D9690B" stroke-width="6" stroke-linecap="round"/>
      <path d="M40 80h20M42 94l19-5M160 80h-20M158 94l-19-5" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="100" cy="95" rx="24" ry="17" fill="#FFF1DC"/>
      ${mata(78, 122, 73)}
      <path d="M93 83h14l-7 8z" fill="#E8486A" stroke="#E8486A" stroke-width="3" stroke-linejoin="round"/>
      <path class="senyum" d="M90 96q5 6 10 0 5 6 10 0" fill="none" stroke="${TINTA}" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse class="mulut" cx="100" cy="101" rx="8" ry="9" fill="#A3213F"/>`,

    sapi: `${badan('#fff')}<path d="M112 150c10-12 28-6 28 10v24c-18 6-36-14-28-34z" fill="#7B4327"/>
      <path d="M72 40C52 38 44 24 50 8c8 12 20 14 34 20zM128 40c20-2 28-16 22-32-8 12-20 14-34 20z" fill="#FFE2A3"/>
      <ellipse cx="42" cy="58" rx="20" ry="11" transform="rotate(14 42 58)" fill="#7B4327"/>
      <ellipse cx="158" cy="58" rx="20" ry="11" transform="rotate(-14 158 58)" fill="#7B4327"/>
      <rect x="56" y="26" width="88" height="90" rx="40" fill="#fff"/>
      <path d="M58 58C60 38 74 26 94 26c4 18-2 48-22 52-10 2-15-8-14-20z" fill="#7B4327"/>
      ${mata(78, 122, 64)}
      <ellipse cx="100" cy="101" rx="42" ry="24" fill="#FFB0C0"/>
      <ellipse cx="84" cy="93" rx="5" ry="4" fill="#C75B77"/><ellipse cx="116" cy="93" rx="5" ry="4" fill="#C75B77"/>
      <path class="senyum" d="M86 107q14 9 28 0" fill="none" stroke="#A3213F" stroke-width="4" stroke-linecap="round"/>
      <ellipse class="mulut" cx="100" cy="110" rx="14" ry="10" fill="#A3213F"/>`,

    ayam: `${badan('#fff')}
      <g fill="#F0413A"><circle cx="80" cy="33" r="13"/><circle cx="100" cy="25" r="15"/><circle cx="120" cy="33" r="13"/></g>
      <ellipse cx="100" cy="76" rx="48" ry="44" fill="#fff"/>
      ${mata(76, 124, 70)}${pipi(66, 134, 88)}
      <ellipse cx="91" cy="112" rx="8" ry="12" fill="#F0413A"/><ellipse cx="109" cy="112" rx="8" ry="12" fill="#F0413A"/>
      <path class="mulut" d="M84 90h32l-16 22z" fill="#E08600" stroke="#E08600" stroke-width="5" stroke-linejoin="round"/>
      <path d="M100 74 82 90q18 9 36 0z" fill="#FFB515" stroke="#FFB515" stroke-width="6" stroke-linejoin="round"/>`,

    kambing: `${badan('#C98B5A')}
      <path d="M84 40C82 16 64 4 46 14c14 4 18 14 20 34zM116 40c2-24 20-36 38-26-14 4-18 14-20 34z" fill="#6B4A8A"/>
      <ellipse cx="46" cy="72" rx="11" ry="25" transform="rotate(24 46 72)" fill="#A96D3F"/>
      <ellipse cx="154" cy="72" rx="11" ry="25" transform="rotate(-24 154 72)" fill="#A96D3F"/>
      <path d="M88 110h24l-12 32z" fill="#fff" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
      <path d="M60 62a40 34 0 0 1 80 0c0 28-14 58-40 58S60 90 60 62z" fill="#C98B5A"/>
      <path d="M90 29a40 34 0 0 1 20 0l6 50a16 20 0 0 1-32 0z" fill="#fff"/>
      <ellipse cx="100" cy="97" rx="22" ry="18" fill="#fff"/>
      ${mata(74, 126, 66)}
      <path d="M94 88l6 5 6-5" fill="none" stroke="${TINTA}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path class="senyum" d="M90 101q10 7 20 0" fill="none" stroke="${TINTA}" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse class="mulut" cx="100" cy="104" rx="9" ry="8" fill="#A3213F"/>`,

    bebek: `${badan('#FFC62E')}
      <path d="M98 40C88 24 94 14 88 6c12 0 18 8 18 16 4-4 8-6 14-5-6 6-6 14-10 23z" fill="#FFC62E"/>
      <ellipse cx="100" cy="76" rx="48" ry="44" fill="#FFD95A"/>
      ${mata(76, 124, 68)}${pipi(62, 138, 84)}
      <ellipse class="mulut" cx="100" cy="102" rx="22" ry="13" fill="#A3213F"/>
      <path d="M68 92c0-10 18-14 32-14s32 4 32 14c0 8-14 9-32 9s-32-1-32-9z" fill="#FF7A1F"/>
      <circle cx="92" cy="86" r="2.6" fill="#A8420A"/><circle cx="108" cy="86" r="2.6" fill="#A8420A"/>`,

    katak: `${badan('#A9CB2B')}
      <g fill="#C9E84C"><circle cx="66" cy="42" r="23"/><circle cx="134" cy="42" r="23"/><ellipse cx="100" cy="82" rx="60" ry="39"/></g>
      <circle cx="66" cy="42" r="15" fill="#fff"/><circle cx="134" cy="42" r="15" fill="#fff"/>
      ${mata(68, 132, 43, 8)}${pipi(54, 146, 88)}
      <circle cx="94" cy="74" r="2.4" fill="#6F8A12"/><circle cx="106" cy="74" r="2.4" fill="#6F8A12"/>
      <path class="senyum" d="M68 92q32 20 64 0" fill="none" stroke="${TINTA}" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse class="mulut" cx="100" cy="100" rx="26" ry="14" fill="#A3213F"/>`,
  };

  // Tempat sembunyi untuk ciluk-ba.
  const tutup = {
    semak: `<path d="M12 200c-14-34 4-62 30-56 2-30 38-42 58-22 20-20 56-8 58 22 26-6 44 22 30 56z" fill="#8FDB6E"/>
      <path d="M52 168q8-12 16 0M92 146q8-12 16 0M132 168q8-12 16 0M80 186q8-12 16 0M112 186q8-12 16 0" fill="none" stroke="#4FAE4B" stroke-width="6" stroke-linecap="round"/>`,
    gentong: `<path d="M46 124h108c30 22 30 52 10 76H36c-20-24-20-54 10-76z" fill="#E2683C"/>
      <path d="M26 158q12 12 24 0t24 0 24 0 24 0 24 0 28 0" fill="none" stroke="#FFD08A" stroke-width="6" stroke-linecap="round"/>
      <rect x="34" y="110" width="132" height="20" rx="10" fill="#B94A25"/>`,
    keranjang: `<path d="M22 122h156l-16 78H38z" fill="#F2B04C"/>
      <path d="M30 146h140M34 168h132M38 190h124" stroke="#C67F1F" stroke-width="6" stroke-dasharray="16 10" stroke-linecap="round"/>
      <rect x="14" y="110" width="172" height="20" rx="10" fill="#C67F1F"/>`,
  };

  // Bentuk memakai kotak 100 x 100.
  const jalur = {
    lingkaran: '<circle cx="50" cy="50" r="42"/>',
    kotak: '<rect x="12" y="12" width="76" height="76" rx="7"/>',
    segitiga: '<path d="M50 14 90 84H10z"/>',
    bintang: '<path d="M50 9 62 37 92 40 69 60 76 90 50 74 24 90 31 60 8 40 38 37z"/>',
    hati: '<path d="M50 88C16 64 8 46 10 33 13 14 38 10 50 30 62 10 87 14 90 33 92 46 84 64 50 88z"/>',
    bulan: '<path d="M62 9A43 43 0 1 0 91 64 36 36 0 0 1 62 9z"/>',
  };
  const wajah = { lingkaran: [50, 46], kotak: [50, 46], segitiga: [50, 60], bintang: [50, 50], hati: [50, 42], bulan: [34, 56] };
  const warnaBentuk = { lingkaran: '#F0413A', kotak: '#1F6FEB', segitiga: '#12A05C', bintang: '#FFC62E', hati: '#7A4BE0', bulan: '#FF7A1F' };
  const isiBentuk = (nama) => {
    const [x, y] = wajah[nama], w = warnaBentuk[nama];
    return `<g fill="${w}" stroke="${w}" stroke-width="8" stroke-linejoin="round">${jalur[nama]}</g>
      ${mata(x - 11, x + 11, y, 4.6)}
      <path d="M${x - 7} ${y + 11}q7 7 14 0" fill="none" stroke="${TINTA}" stroke-width="3.4" stroke-linecap="round"/>`;
  };
  const isiLubang = (nama) =>
    `<g fill="#8E1F55" stroke="#8E1F55" stroke-width="13" stroke-linejoin="round">${jalur[nama]}</g>`;

  const isiBalon = (warna, kilau = '#fff') => `<path d="M50 104q-10 12 0 22t0 22" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <path d="M50 94 41 107h18z" fill="${warna}" stroke="${warna}" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="50" cy="50" rx="41" ry="47" fill="${warna}"/>
    <ellipse cx="34" cy="32" rx="8" ry="13" transform="rotate(28 34 32)" fill="${kilau}" opacity=".65"/>`;

  // ---- Odong-odong ----
  const roda = (x) => `<g transform="translate(${x} 262)"><circle r="28" fill="${TINTA}"/>
    <g class="roda"><circle r="17" fill="#fff"/><path d="M0-17V17M-17 0H17" stroke="#F0413A" stroke-width="6"/></g><circle r="6" fill="#FFC62E"/></g>`;
  const atap = (x, y, lebar, warna) => {
    const n = 5, w = lebar / n;
    let tirai = '', lampu = '';
    for (let i = 0; i < n; i++) {
      const a = x + i * w;
      tirai += `<path d="M${a} ${y}h${w}v8a${w / 2} ${w / 2} 0 0 1-${w} 0z" fill="${i % 2 ? '#fff' : warna}"/>`;
      lampu += `<circle class="lampu" style="animation-delay:${i * -0.8}s" cx="${a + w / 2}" cy="${y - 7}" r="5.5"/>`;
    }
    return `${tirai}<path d="M${x - 6} ${y + 4}q4-46 ${lebar / 2 + 6}-46t${lebar / 2 + 6} 46z" fill="${warna}"/>${lampu}`;
  };
  const hiasan = (x, y, n) => Array.from({ length: n }, (_, i) =>
    `<path d="M${x + i * 32} ${y - 11}l11 11-11 11-11-11z" fill="${i % 2 ? '#fff' : '#FFC62E'}"/>`).join('');

  const penumpang = {
    'ciluk-ba': `<g transform="translate(48 76) scale(.62)">${hewan.kucing}</g>`,
    balon: `<g transform="translate(34 88) scale(.62)">${isiBalon('#F0413A')}</g><g transform="translate(122 88) scale(.62)">${isiBalon('#12A05C')}</g>
      <g transform="translate(74 78) scale(.72)">${isiBalon('#FF7FB0')}</g>`,
    bentuk: `<g transform="translate(37 116) scale(.7)">${isiBentuk('kotak')}</g><g transform="translate(112 116) scale(.7)">${isiBentuk('lingkaran')}</g>
      <g transform="translate(78 64) scale(.62)">${isiBentuk('segitiga')}</g>`,
    musik: ['#F0413A', '#FF7FB0', '#12A05C', '#1F6FEB', '#7A4BE0'].map((w, i) =>
      `<rect x="${44 + i * 28}" y="${88 + i * 9}" width="22" height="110" rx="9" fill="${w}"/><circle cx="${55 + i * 28}" cy="${101 + i * 9}" r="4" fill="#fff"/>`).join(''),
  };
  const gerbong = (nama, warna, gelap) => `<svg viewBox="0 0 220 292" aria-hidden="true">
    <path d="M0 240h220" stroke="${TINTA}" stroke-width="12"/>
    <path d="M28 66v130M192 66v130" stroke="#fff" stroke-width="10"/>
    ${penumpang[nama]}
    <path d="M12 184h196v42a24 24 0 0 1-24 24H36a24 24 0 0 1-24-24z" fill="${warna}"/>
    <path d="M12 184h196v12H12z" fill="${gelap}"/>${hiasan(46, 220, 5)}
    ${roda(62)}${roda(158)}${atap(12, 58, 196, gelap)}</svg>`;

  const kepala = `<svg viewBox="0 0 300 292" aria-hidden="true">
    <path d="M200 240h100" stroke="${TINTA}" stroke-width="12"/>
    <path d="M136 72v120M278 72v120" stroke="#fff" stroke-width="10"/>
    <g transform="translate(142 82) scale(.62)">${hewan.ayam}</g>
    <path d="M132 176l22-30" stroke="${TINTA}" stroke-width="8" stroke-linecap="round"/>
    <path d="M12 226v-26a50 50 0 0 1 50-50h54c10 0 16 8 16 18v16h156v42a24 24 0 0 1-24 24H36a24 24 0 0 1-24-24z" fill="#F0413A"/>
    <path d="M132 184h156v12H132z" fill="#B8211F"/>
    <circle cx="34" cy="198" r="17" fill="#fff"/><circle cx="34" cy="198" r="11" fill="#FFC62E"/>
    <path d="M70 172h38M70 186h38" stroke="#B8211F" stroke-width="7" stroke-linecap="round"/>
    <rect x="2" y="230" width="66" height="16" rx="8" fill="#fff"/>${hiasan(152, 220, 4)}
    ${roda(88)}${roda(226)}${atap(118, 64, 172, '#B8211F')}
    <rect x="120" y="0" width="168" height="34" rx="9" fill="${TINTA}"/>
    <text x="204" y="25" text-anchor="middle" font-size="24" font-weight="800" fill="#FFC62E" textLength="146" lengthAdjust="spacingAndGlyphs">Odong-Odong</text></svg>`;

  const pohon = (x, y, s, w) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${w}" stroke-linecap="round">
    <path d="M0 0C-4-70 4-130 26-190" stroke-width="16"/>
    <path d="M26-190c-34-30-70-20-88 14M26-190c-20-44-54-54-84-40M26-190c10-46 44-60 76-46M26-190c36-26 74-12 84 24M26-190c-10 24-34 40-40 62" stroke-width="18"/></g>`;
  const rumah = (x, y, s, w, j) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M20-90h200V0H20z" fill="${w}"/>
    <path d="M0-86 60-130 84-176h72l24 46 60 44z" fill="${j}"/><path d="M100 0v-58h40V0zM44-62h32v30H44zM164-62h32v30h-32z" fill="${j}"/></g>`;
  const potongan = `${rumah(60, 400, 1.1, '#FFB81A', '#F39C00')}${pohon(400, 400, 1.2, '#F7A90A')}${pohon(500, 400, .85, '#F39C00')}
    ${rumah(620, 400, .9, '#FFB81A', '#F7A90A')}${rumah(890, 400, 1.25, '#FFB81A', '#F39C00')}${pohon(1270, 400, 1.05, '#F39C00')}${rumah(1340, 400, .8, '#FFB81A', '#F7A90A')}`;
  const kampung = `<svg viewBox="0 0 3200 400" preserveAspectRatio="xMinYMax meet" aria-hidden="true">${potongan}<g transform="translate(1600 0)">${potongan}</g></svg>`;
  const layang = (a, b) => `<svg viewBox="0 0 100 190" aria-hidden="true"><path d="M50 6 92 50 50 112 8 50z" fill="${a}"/><path d="M50 6 92 50H50zM8 50h42v62z" fill="${b}"/>
    <path d="M50 112q-18 18 0 36t0 36" fill="none" stroke="${TINTA}" stroke-width="4" stroke-linecap="round"/></svg>`;

  const pulang = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M14 66v-8a16 16 0 0 1 16-16h12v10h42v14a7 7 0 0 1-7 7H21a7 7 0 0 1-7-7z" fill="#F0413A"/>
    <path d="M46 30v24M80 30v24" stroke="${TINTA}" stroke-width="5"/><path d="M38 32q3-16 25-16t25 16z" fill="#B8211F"/>
    <circle cx="33" cy="76" r="10" fill="${TINTA}"/><circle cx="70" cy="76" r="10" fill="${TINTA}"/><circle cx="33" cy="76" r="4" fill="#FFC62E"/><circle cx="70" cy="76" r="4" fill="#FFC62E"/></svg>`;

  const svg = (isi, kotak) => `<svg viewBox="${kotak}" aria-hidden="true">${isi}</svg>`;
  return { hewan, tutup, isiBentuk, isiLubang, isiBalon, warnaBentuk, gerbong, kepala, kampung, layang, pulang, svg };
})();
