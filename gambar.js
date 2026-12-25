// Semua gambar digambar sendiri sebagai SVG, jadi tidak ada berkas yang diunduh dari luar.
const Gambar = (() => {
  const TINTA = '#2B2A6B';

  const mata = (x1, x2, y, r = 6.5) =>
    `<g class="mata" fill="${TINTA}"><circle cx="${x1}" cy="${y}" r="${r}"/><circle cx="${x2}" cy="${y}" r="${r}"/></g>
     <g class="mata" fill="#fff"><circle cx="${x1 + 2}" cy="${y - 2.4}" r="${r / 3}"/><circle cx="${x2 + 2}" cy="${y - 2.4}" r="${r / 3}"/></g>`;
  const pipi = (x1, x2, y, warna = '#FF7A8A') =>
    `<g fill="${warna}" opacity=".55"><ellipse cx="${x1}" cy="${y}" rx="8" ry="5.5"/><ellipse cx="${x2}" cy="${y}" rx="8" ry="5.5"/></g>`;
  const badan = (warna) => `<path d="M44 210c0-62 14-92 56-92s56 30 56 92z" fill="${warna}"/>`;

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

  // Makanan memakai kotak 100 x 100.
  const makanan = {
    ikan: `<path d="M66 50 94 28v44z" fill="#1F7FD6" stroke="#1F7FD6" stroke-width="8" stroke-linejoin="round"/>
      <path d="M40 24q14-16 26-6l-6 14z" fill="#1F7FD6"/><ellipse cx="44" cy="52" rx="38" ry="26" fill="#3FA9F5"/>
      <path d="M52 34q10 18 0 36M66 40q6 12 0 24" fill="none" stroke="#1F7FD6" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="26" cy="46" r="7.5" fill="#fff"/><circle cx="25" cy="46" r="4" fill="${TINTA}"/><path d="M10 60q7 5 13 1" fill="none" stroke="${TINTA}" stroke-width="3.4" stroke-linecap="round"/>`,
    rumput: `<path d="M20 90C22 56 14 38 6 26c18 6 28 22 30 40C36 40 38 22 32 8c16 14 22 34 20 56 4-22 14-40 30-50-6 18-10 32-10 48 6-12 14-18 24-20-12 14-16 30-16 48z" fill="#35B24A"/>
      <path d="M34 90c2-18 0-30-6-42M52 90c0-20 2-34 8-48M70 90c0-14 4-24 10-32" fill="none" stroke="#1C8533" stroke-width="4.5" stroke-linecap="round"/><rect x="12" y="82" width="74" height="13" rx="6.5" fill="#A8683A"/>`,
    jagung: `<path d="M50 6c18 6 24 26 22 50-2 18-10 30-22 34-12-4-20-16-22-34-2-24 4-44 22-50z" fill="#FFC62E"/>
      <g fill="#F29A00"><circle cx="50" cy="22" r="4"/><circle cx="40" cy="32" r="4"/><circle cx="60" cy="32" r="4"/><circle cx="50" cy="42" r="4"/><circle cx="38" cy="50" r="4"/><circle cx="62" cy="50" r="4"/><circle cx="50" cy="60" r="4"/></g>
      <path d="M50 96C24 92 14 70 18 42c16 10 28 28 32 54zM50 96c26-4 36-26 32-54-16 10-28 28-32 54z" fill="#35B24A"/>`,
    wortel: `<path d="M50 34C38 18 30 14 20 14c4 10 14 18 26 24M50 34C48 18 50 8 56 2c6 10 4 22 0 34M52 36c10-14 20-18 30-16-4 10-14 18-26 22" fill="#35B24A" stroke="#35B24A" stroke-width="4" stroke-linejoin="round"/>
      <path d="M30 42c8-10 34-10 42 0 4 22-10 46-21 56-11-10-25-34-21-56z" fill="#FF7A1F"/><path d="M32 54h14M58 64h12M40 76h10" stroke="#C9540B" stroke-width="4.5" stroke-linecap="round"/>`,
    cacing: `<path d="M12 78q14 14 26-2t24-10 14-30" fill="none" stroke="#FF8FA6" stroke-width="20" stroke-linecap="round"/>
      <path d="M22 76l6 12M40 64l12 10M58 58l8 14" stroke="#E8607F" stroke-width="4" stroke-linecap="round"/>
      <circle cx="76" cy="30" r="15" fill="#FF8FA6"/><circle cx="71" cy="27" r="3.6" fill="${TINTA}"/><circle cx="83" cy="27" r="3.6" fill="${TINTA}"/><path d="M72 36q5 5 10 0" fill="none" stroke="${TINTA}" stroke-width="3" stroke-linecap="round"/>`,
    lalat: `<g fill="#CDEBFA" stroke="#7FB9D6" stroke-width="3"><ellipse cx="28" cy="32" rx="22" ry="13" transform="rotate(32 28 32)"/><ellipse cx="72" cy="32" rx="22" ry="13" transform="rotate(-32 72 32)"/></g>
      <path d="M26 62 14 70M28 74 18 86M74 62l12 8M72 74l10 12" stroke="${TINTA}" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="50" cy="66" rx="24" ry="27" fill="#4B49A0"/><path d="M28 70h44M32 82h36" stroke="${TINTA}" stroke-width="4"/>
      <circle cx="39" cy="46" r="13" fill="#F0413A"/><circle cx="61" cy="46" r="13" fill="#F0413A"/><circle cx="41" cy="47" r="4.5" fill="#fff"/><circle cx="59" cy="47" r="4.5" fill="#fff"/><path d="M44 63q6 5 12 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  };

  const lumpur = '<path d="M-17-4C-18-15-7-19 1-16c7-6 18 0 16 9 6 7 0 19-9 17-5 7-17 5-18-3-7 1-11-5-7-11z" fill="#7A4A26"/><circle cx="-4" cy="-6" r="3" fill="#9C6638"/><circle cx="7" cy="3" r="2.4" fill="#9C6638"/>';
  const bak = `<path d="M40 190l-8 12M160 190l8 12" stroke="#E39A1C" stroke-width="10" stroke-linecap="round"/>
    <path d="M14 142h172l-10 34a24 24 0 0 1-23 18H47a24 24 0 0 1-23-18z" fill="#fff"/><path d="M24 160h152l-4 14H28z" fill="#D9F1FA"/>
    <g fill="#EAF8FD"><circle cx="24" cy="134" r="12"/><circle cx="46" cy="129" r="15"/><circle cx="72" cy="134" r="12"/><circle cx="96" cy="130" r="14"/><circle cx="122" cy="134" r="12"/><circle cx="148" cy="129" r="15"/><circle cx="174" cy="134" r="12"/></g>
    <rect x="6" y="134" width="188" height="16" rx="8" fill="#fff"/>`;
  const spons = `<rect x="8" y="22" width="84" height="56" rx="16" fill="#FFC62E"/><path d="M8 58h84v4a16 16 0 0 1-16 16H24A16 16 0 0 1 8 62z" fill="#35B24A"/>
    <g fill="#E39A1C"><circle cx="28" cy="38" r="5"/><circle cx="50" cy="46" r="4"/><circle cx="70" cy="36" r="6"/></g><g fill="#fff"><circle cx="16" cy="18" r="9"/><circle cx="34" cy="10" r="6"/><circle cx="84" cy="16" r="7"/></g>`;
  const bintang = `<g fill="#FFC62E" stroke="#FFC62E" stroke-width="9" stroke-linejoin="round">${jalur.bintang}</g>`;
  const piala = `<g class="piala"><g transform="translate(74 -44) scale(.72)"><g fill="#fff" stroke="#fff" stroke-width="24" stroke-linejoin="round">${jalur.bintang}</g>${bintang}${mata(39, 61, 50, 4.6)}<path d="M43 61q7 7 14 0" fill="none" stroke="${TINTA}" stroke-width="3.4" stroke-linecap="round"/></g></g>`;
  const not = (w) => `<path d="M40 74V20l38-9v54" fill="none" stroke="${w}" stroke-width="10" stroke-linejoin="round"/><ellipse cx="29" cy="75" rx="16" ry="12" fill="${w}"/><ellipse cx="67" cy="66" rx="16" ry="12" fill="${w}"/>`;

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
    makan: `<g transform="translate(34 104) scale(.8)">${makanan.wortel}</g><g transform="translate(108 104) scale(.8)">${makanan.jagung}</g><g transform="translate(68 74) scale(.74)">${makanan.ikan}</g>`,
    mandi: `<g transform="translate(48 70) scale(.62)">${hewan.bebek}${bak}</g>`,
    musik: ['#F0413A', '#FF7FB0', '#12A05C', '#1F6FEB', '#7A4BE0'].map((w, i) =>
      `<rect x="${44 + i * 28}" y="${88 + i * 9}" width="22" height="110" rx="9" fill="${w}"/><circle cx="${55 + i * 28}" cy="${101 + i * 9}" r="4" fill="#fff"/>`).join(''),
  };
  const gerbong = (nama, warna, gelap) => `<svg viewBox="0 0 220 292" aria-hidden="true">
    <path d="M0 240h220" stroke="${TINTA}" stroke-width="12"/>
    <path d="M28 66v130M192 66v130" stroke="#fff" stroke-width="10"/>
    ${penumpang[nama]}
    <path d="M12 184h196v42a24 24 0 0 1-24 24H36a24 24 0 0 1-24-24z" fill="${warna}"/>
    <path d="M12 184h196v12H12z" fill="${gelap}"/>${hiasan(46, 220, 5)}
    ${roda(62)}${roda(158)}${atap(12, 58, 196, gelap)}${piala}</svg>`;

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
    <rect x="120" y="0" width="168" height="34" rx="9" fill="${TINTA}" stroke="#FFC62E" stroke-width="3"/>
    <text x="204" y="25" text-anchor="middle" font-size="24" font-weight="800" fill="#FFC62E" textLength="146" lengthAdjust="spacingAndGlyphs">Odong-Odong</text></svg>`;

  const pohon = (x, y, s, w) => `<g class="s${w}" transform="translate(${x} ${y}) scale(${s})" fill="none" stroke-linecap="round">
    <path d="M0 0C-4-70 4-130 26-190" stroke-width="16"/>
    <path d="M26-190c-34-30-70-20-88 14M26-190c-20-44-54-54-84-40M26-190c10-46 44-60 76-46M26-190c36-26 74-12 84 24M26-190c-10 24-34 40-40 62" stroke-width="18"/></g>`;
  const rumah = (x, y, s, w, j) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="k${w}" d="M20-90h200V0H20z"/>
    <path class="k${j}" d="M0-86 60-130 84-176h72l24 46 60 44zM100 0v-58h40V0z"/><path class="k${j} jendela" d="M44-62h32v30H44zM164-62h32v30h-32z"/></g>`;
  const potongan = `${rumah(60, 400, 1.1, 1, 2)}${pohon(400, 400, 1.2, 3)}${pohon(500, 400, .85, 2)}
    ${rumah(620, 400, .9, 1, 3)}${rumah(890, 400, 1.25, 1, 2)}${pohon(1270, 400, 1.05, 2)}${rumah(1340, 400, .8, 1, 3)}`;
  const bola = (isi) => `<svg viewBox="0 0 120 120" aria-hidden="true">${isi}</svg>`;
  const sinar = Array.from({ length: 10 }, (_, i) => `<path d="M60 4v14" transform="rotate(${i * 36} 60 60)"/>`).join('');
  const matahari = bola(`<g class="sinar" stroke="#FF7A1F" stroke-width="9" stroke-linecap="round">${sinar}</g><circle cx="60" cy="60" r="34" fill="#FF7A1F"/>${pipi(41, 79, 68, '#F0413A')}${mata(49, 71, 57, 5)}<path d="M51 69q9 9 18 0" fill="none" stroke="${TINTA}" stroke-width="4" stroke-linecap="round"/>`);
  const rembulan = bola(`<circle cx="60" cy="60" r="42" fill="#FFF1B8"/><g fill="#F2DC8C"><circle cx="38" cy="42" r="8"/><circle cx="84" cy="48" r="6"/><circle cx="74" cy="84" r="8"/></g><path d="M43 60q6 6 12 0M67 60q6 6 12 0M53 73q8 7 16 0" fill="none" stroke="${TINTA}" stroke-width="4" stroke-linecap="round"/>`);
  const kerlip = `<svg viewBox="0 0 1600 500" preserveAspectRatio="xMidYMin slice" aria-hidden="true" fill="#fff">${[[90, 210], [230, 60], [340, 250], [480, 120], [610, 40], [700, 230], [860, 90], [990, 190], [1130, 50], [1230, 240], [1380, 120], [1500, 40], [1550, 260]].map(([x, y], i) => `<circle class="kerlip" style="animation-delay:${i * -0.7}s" cx="${x}" cy="${y}" r="${4 + i % 3 * 2}"/>`).join('')}</svg>`;
  const kebun = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 250C260 130 520 150 800 230s560 60 800-50v720H0z" fill="#3DB377"/><path d="M0 330c300-90 640-60 900 0s480 40 700-40v610H0z" fill="#17905A"/>
    <g fill="#2AA56B"><ellipse cx="260" cy="620" rx="220" ry="26"/><ellipse cx="1180" cy="560" rx="260" ry="26"/><ellipse cx="760" cy="840" rx="320" ry="28"/></g></svg>`;
  const kampung = `<svg viewBox="0 0 3200 400" preserveAspectRatio="xMinYMax meet" aria-hidden="true">${potongan}<g transform="translate(1600 0)">${potongan}</g></svg>`;
  const layang = (a, b) => `<svg viewBox="0 0 100 190" aria-hidden="true"><path d="M50 6 92 50 50 112 8 50z" fill="${a}"/><path d="M50 6 92 50H50zM8 50h42v62z" fill="${b}"/>
    <path class="tali" d="M50 112q-18 18 0 36t0 36" fill="none" stroke-width="4" stroke-linecap="round"/></svg>`;

  const pulang = `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M14 66v-8a16 16 0 0 1 16-16h12v10h42v14a7 7 0 0 1-7 7H21a7 7 0 0 1-7-7z" fill="#F0413A"/>
    <path d="M46 30v24M80 30v24" stroke="${TINTA}" stroke-width="5"/><path d="M38 32q3-16 25-16t25 16z" fill="#B8211F"/>
    <circle cx="33" cy="76" r="10" fill="${TINTA}"/><circle cx="70" cy="76" r="10" fill="${TINTA}"/><circle cx="33" cy="76" r="4" fill="#FFC62E"/><circle cx="70" cy="76" r="4" fill="#FFC62E"/></svg>`;

  const svg = (isi, kotak) => `<svg viewBox="${kotak}" aria-hidden="true">${isi}</svg>`;
  return { hewan, tutup, isiBentuk, isiLubang, isiBalon, warnaBentuk, makanan, lumpur, bak, spons, bintang, not, gerbong, kepala, kampung, matahari, rembulan, kerlip, kebun, layang, pulang, svg };
})();
