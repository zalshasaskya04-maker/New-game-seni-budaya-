/* =========================================================
   PETUALANGAN DUNIA SENI RUPA: MISI MENYELAMATKAN KERAJAAN WARNA
   Complete Interactive Fantasy RPG Engine & 5 Playable Missions
   ========================================================= */

(() => {
  'use strict';

  const STORAGE_KEY = 'kerajaan_warna_save_v1';

  /* ---------------------------------------------------------
     SVG ART LIBRARY (Cute Pixar-inspired vector illustrations)
     --------------------------------------------------------- */
  const SVG = {
    king() {
      return `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="Raja Warna">
        <defs>
          <radialGradient id="kbg" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#fff7d6"/>
            <stop offset="100%" stop-color="#ffd98a"/>
          </radialGradient>
          <linearGradient id="krobe" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3b7cff"/>
            <stop offset="100%" stop-color="#1c44a3"/>
          </linearGradient>
          <linearGradient id="kcrown" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffe57a"/>
            <stop offset="100%" stop-color="#e59400"/>
          </linearGradient>
        </defs>
        <rect width="120" height="120" fill="url(#kbg)"/>
        <!-- Royal cape & robe -->
        <path d="M18 120 Q22 82 60 80 Q98 82 102 120 Z" fill="#d93848"/>
        <path d="M32 120 Q36 86 60 84 Q84 86 88 120 Z" fill="url(#krobe)"/>
        <!-- White fur collar -->
        <path d="M26 88 Q42 78 60 84 Q78 78 94 88 Q82 99 60 95 Q38 99 26 88 Z" fill="#fffdf8" stroke="#e8dfcc" stroke-width="1.5"/>
        <!-- Face -->
        <circle cx="60" cy="57" r="24" fill="#ffdfc0" stroke="#e9b88e" stroke-width="1.5"/>
        <!-- Rosy cheeks -->
        <ellipse cx="45" cy="61" rx="5" ry="3.2" fill="#ff9e9e" opacity="0.65"/>
        <ellipse cx="75" cy="61" rx="5" ry="3.2" fill="#ff9e9e" opacity="0.65"/>
        <!-- Kind big eyes -->
        <circle cx="51" cy="53" r="4.2" fill="#2c2a4a"/>
        <circle cx="69" cy="53" r="4.2" fill="#2c2a4a"/>
        <circle cx="52.4" cy="51.6" r="1.5" fill="#fff"/>
        <circle cx="70.4" cy="51.6" r="1.5" fill="#fff"/>
        <!-- Fluffy white beard & mustache -->
        <path d="M36 62 Q40 86 60 88 Q80 86 84 62 Q76 70 60 72 Q44 70 36 62 Z" fill="#ffffff" stroke="#e6e1d8" stroke-width="1.2"/>
        <path d="M46 65 Q53 60 60 65 Q67 60 74 65 Q67 71 60 67 Q53 71 46 65 Z" fill="#fff"/>
        <!-- Happy smile -->
        <path d="M54 69 Q60 75 66 69" stroke="#d96a6a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <!-- Nose -->
        <circle cx="60" cy="60" r="3.6" fill="#f3b896"/>
        <!-- Crown with rainbow gems -->
        <path d="M36 39 L40 18 L51 30 L60 12 L69 30 L80 18 L84 39 Z" fill="url(#kcrown)" stroke="#c77b00" stroke-width="1.8" stroke-linejoin="round"/>
        <rect x="35" y="36" width="50" height="7" rx="3.5" fill="#ffbe3b" stroke="#c77b00" stroke-width="1.4"/>
        <circle cx="48" cy="39.5" r="2.8" fill="#ff4d6d"/>
        <circle cx="60" cy="39.5" r="3.2" fill="#32d9ca"/>
        <circle cx="72" cy="39.5" r="2.8" fill="#44a8ff"/>
        <!-- Magic paintbrush scepter -->
        <g transform="rotate(14 96 76)">
          <rect x="94" y="48" width="5" height="58" rx="2.5" fill="#e59400"/>
          <path d="M90 50 Q96.5 34 103 50 Z" fill="#ff6b6b"/>
          <circle cx="96.5" cy="38" r="3.5" fill="#fff4b0"/>
        </g>
      </svg>`;
    },

    monster() {
      return `
      <svg viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg" aria-label="Monster Kabut">
        <defs>
          <radialGradient id="mbody" cx="45%" cy="35%" r="60%">
            <stop offset="0%" stop-color="#c9d6e8"/>
            <stop offset="55%" stop-color="#7c90ad"/>
            <stop offset="100%" stop-color="#4e5d7a"/>
          </radialGradient>
        </defs>
        <!-- Swirling mist base -->
        <ellipse cx="70" cy="118" rx="44" ry="12" fill="#9fb0c7" opacity="0.55"/>
        <!-- Cute fluffy cloud body -->
        <path d="M26 92 C10 82 14 54 32 48 C34 26 60 16 78 26 C98 18 118 36 112 56 C128 66 124 92 104 98 C96 114 44 116 32 100 Z"
          fill="url(#mbody)" stroke="#3d4b66" stroke-width="2.5"/>
        <!-- Wispy arms -->
        <path d="M24 72 Q6 62 12 46" stroke="#8da0bc" stroke-width="9" stroke-linecap="round" fill="none"/>
        <path d="M116 72 Q134 62 128 46" stroke="#8da0bc" stroke-width="9" stroke-linecap="round" fill="none"/>
        <!-- Big goofy eyes -->
        <circle cx="53" cy="64" r="13" fill="#fff" stroke="#3d4b66" stroke-width="2"/>
        <circle cx="87" cy="64" r="13" fill="#fff" stroke="#3d4b66" stroke-width="2"/>
        <circle cx="56" cy="66" r="6" fill="#2c2a4a"/>
        <circle cx="84" cy="66" r="6" fill="#2c2a4a"/>
        <circle cx="58" cy="63" r="2.2" fill="#fff"/>
        <circle cx="86" cy="63" r="2.2" fill="#fff"/>
        <!-- Grumpy-cute eyebrows -->
        <path d="M40 49 L62 56" stroke="#3d4b66" stroke-width="4" stroke-linecap="round"/>
        <path d="M100 49 L78 56" stroke="#3d4b66" stroke-width="4" stroke-linecap="round"/>
        <!-- Mischievous mouth -->
        <path d="M52 87 Q70 79 88 87 Q70 98 52 87 Z" fill="#3a4561" stroke="#2c354c" stroke-width="2"/>
        <polygon points="59,86 64,85 62,91" fill="#fff"/>
        <polygon points="78,86 83,85 80,91" fill="#fff"/>
      </svg>`;
    },

    itemRumah() {
      return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="10" width="80" height="80" rx="14" fill="#fffdf6" stroke="#d4b47e" stroke-width="5"/>
        <rect x="15" y="15" width="70" height="70" rx="10" fill="#d9f1ff"/>
        <circle cx="71" cy="29" r="8" fill="#ffce45"/>
        <rect x="15" y="68" width="70" height="17" rx="4" fill="#76cf7b"/>
        <polygon points="28,48 50,28 72,48" fill="#ff6b6b" stroke="#b93838" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="33" y="48" width="34" height="25" fill="#fff4d2" stroke="#c89e52" stroke-width="2"/>
        <rect x="45" y="57" width="10" height="16" rx="2" fill="#b36b3b"/>
        <rect x="37" y="53" width="6" height="6" fill="#74cbff"/>
        <rect x="57" y="53" width="6" height="6" fill="#74cbff"/>
      </svg>`;
    },

    itemLukisan() {
      return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="12" width="84" height="76" rx="10" fill="#c7833a" stroke="#7c4714" stroke-width="4"/>
        <rect x="16" y="20" width="68" height="60" rx="4" fill="#7ad1ff"/>
        <circle cx="67" cy="34" r="9" fill="#ffe156"/>
        <path d="M16 66 L36 42 L54 62 L68 48 L84 66 L84 80 L16 80 Z" fill="#3db568"/>
        <path d="M16 70 Q50 56 84 70 L84 80 L16 80 Z" fill="#2e8e50"/>
        <path d="M18 42 Q26 36 34 42" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
      </svg>`;
    },

    itemBunga() {
      return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="10" width="80" height="80" rx="14" fill="#fffdf6" stroke="#d4b47e" stroke-width="5"/>
        <rect x="15" y="15" width="70" height="70" rx="10" fill="#eef9e8"/>
        <path d="M50 54 L50 80" stroke="#3aa856" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="40" cy="69" rx="10" ry="5" transform="rotate(-25 40 69)" fill="#54c96d"/>
        <ellipse cx="60" cy="69" rx="10" ry="5" transform="rotate(25 60 69)" fill="#54c96d"/>
        <circle cx="50" cy="30" r="10" fill="#ff7aa2"/>
        <circle cx="64" cy="40" r="10" fill="#ff7aa2"/>
        <circle cx="59" cy="54" r="10" fill="#ff7aa2"/>
        <circle cx="41" cy="54" r="10" fill="#ff7aa2"/>
        <circle cx="36" cy="40" r="10" fill="#ff7aa2"/>
        <circle cx="50" cy="43" r="10" fill="#ffd147" stroke="#e09f00" stroke-width="2"/>
      </svg>`;
    },

    linePath(type) {
      if (type === 'lurus') {
        return `<svg viewBox="0 0 220 90" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="204" height="74" rx="16" fill="#e8f7ff" stroke="#b6e2ff" stroke-width="3"/>
          <line x1="22" y1="45" x2="198" y2="45" stroke="#1ec3b4" stroke-width="11" stroke-linecap="round"/>
          <line x1="22" y1="45" x2="198" y2="45" stroke="#ffffff" stroke-width="3" stroke-dasharray="10 10" stroke-linecap="round"/>
        </svg>`;
      }
      if (type === 'lengkung') {
        return `<svg viewBox="0 0 220 90" xmlns="http://www.w3.org/2000/svg">
          <rect x="8" y="8" width="204" height="74" rx="16" fill="#fff2f7" stroke="#ffc6dc" stroke-width="3"/>
          <path d="M22 60 Q66 12 110 45 T198 32" fill="none" stroke="#ff6b9d" stroke-width="11" stroke-linecap="round"/>
          <path d="M22 60 Q66 12 110 45 T198 32" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="10 10" stroke-linecap="round"/>
        </svg>`;
      }
      return `<svg viewBox="0 0 220 90" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="8" width="204" height="74" rx="16" fill="#fff7e3" stroke="#ffdc8a" stroke-width="3"/>
        <polyline points="22,64 56,24 90,64 124,24 158,64 198,24" fill="none" stroke="#ff9f1c" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="22,64 56,24 90,64 124,24 158,64 198,24" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="9 9" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    },

    shapeIcon(shape) {
      if (shape === 'segitiga') {
        return `<svg viewBox="0 0 80 80"><polygon points="40,10 72,68 8,68" fill="#ff6b6b" stroke="#c93838" stroke-width="4" stroke-linejoin="round"/></svg>`;
      }
      if (shape === 'persegi') {
        return `<svg viewBox="0 0 80 80"><rect x="12" y="12" width="56" height="56" rx="5" fill="#ffbe3b" stroke="#cf8700" stroke-width="4"/></svg>`;
      }
      if (shape === 'persegi-panjang') {
        return `<svg viewBox="0 0 80 80"><rect x="20" y="10" width="40" height="60" rx="5" fill="#32d9ca" stroke="#0d9185" stroke-width="4"/></svg>`;
      }
      return `<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="28" fill="#52b0ff" stroke="#1b72c9" stroke-width="4"/></svg>`;
    },

    flower(petalColor, centerColor) {
      return `<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg">
        <path d="M45 50 L45 84" stroke="#3aa856" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="34" cy="74" rx="10" ry="5" transform="rotate(-24 34 74)" fill="#54c96d"/>
        <ellipse cx="56" cy="74" rx="10" ry="5" transform="rotate(24 56 74)" fill="#54c96d"/>
        <circle cx="45" cy="22" r="12" fill="${petalColor}" stroke="rgba(0,0,0,0.12)" stroke-width="1.5"/>
        <circle cx="63" cy="34" r="12" fill="${petalColor}" stroke="rgba(0,0,0,0.12)" stroke-width="1.5"/>
        <circle cx="57" cy="54" r="12" fill="${petalColor}" stroke="rgba(0,0,0,0.12)" stroke-width="1.5"/>
        <circle cx="33" cy="54" r="12" fill="${petalColor}" stroke="rgba(0,0,0,0.12)" stroke-width="1.5"/>
        <circle cx="27" cy="34" r="12" fill="${petalColor}" stroke="rgba(0,0,0,0.12)" stroke-width="1.5"/>
        <circle cx="45" cy="39" r="11" fill="${centerColor}" stroke="rgba(0,0,0,0.15)" stroke-width="1.5"/>
      </svg>`;
    },

    toolPensil() {
      return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <g transform="rotate(-38 50 50)">
          <rect x="38" y="14" width="24" height="54" rx="4" fill="#ffbe3b" stroke="#b57400" stroke-width="3"/>
          <rect x="46" y="14" width="8" height="54" fill="#ffe17d"/>
          <rect x="38" y="6" width="24" height="12" rx="4" fill="#ff7fa0" stroke="#b94462" stroke-width="2.5"/>
          <rect x="38" y="16" width="24" height="7" fill="#c7d0dd"/>
          <polygon points="38,68 62,68 50,92" fill="#f6d2a4" stroke="#b57400" stroke-width="3" stroke-linejoin="round"/>
          <polygon points="46,84 54,84 50,92" fill="#3a3d52"/>
        </g>
        <circle cx="26" cy="24" r="4" fill="#fff176"/>
        <circle cx="78" cy="72" r="5" fill="#fff176"/>
      </svg>`;
    },

    toolKuas() {
      return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <g transform="rotate(32 50 50)">
          <rect x="42" y="10" width="16" height="48" rx="6" fill="#9b62ff" stroke="#5b28b5" stroke-width="3"/>
          <rect x="41" y="54" width="18" height="12" rx="2" fill="#d7dde6" stroke="#6c778c" stroke-width="2.5"/>
          <path d="M39 66 Q50 96 61 66 Z" fill="#ff6b6b" stroke="#b52d2d" stroke-width="2.5"/>
          <path d="M46 76 Q50 90 55 76 Z" fill="#ffd94a"/>
        </g>
        <circle cx="75" cy="25" r="4.5" fill="#70f3ff"/>
      </svg>`;
    },

    toolKertas() {
      return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="10" width="60" height="80" rx="8" fill="#fffdf6" stroke="#7da3c9" stroke-width="3.5"/>
        <line x1="30" y1="28" x2="70" y2="28" stroke="#c3d9ee" stroke-width="4" stroke-linecap="round"/>
        <line x1="30" y1="42" x2="70" y2="42" stroke="#c3d9ee" stroke-width="4" stroke-linecap="round"/>
        <path d="M30 62 Q45 48 60 62 T72 58" fill="none" stroke="#ff7aa2" stroke-width="4" stroke-linecap="round"/>
        <circle cx="38" cy="74" r="5" fill="#ffbe3b"/>
        <circle cx="52" cy="74" r="5" fill="#32d9ca"/>
        <circle cx="66" cy="74" r="5" fill="#52b0ff"/>
      </svg>`;
    },

    castleGate(isOpen) {
      return `<svg viewBox="0 0 220 150" class="castle-gate-svg" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 145 L22 65 Q22 10 110 10 Q198 10 198 65 L198 145 Z" fill="#e6d8be" stroke="#99825c" stroke-width="5"/>
        <path d="M40 145 L40 68 Q40 28 110 28 Q180 28 180 68 L180 145 Z" fill="${isOpen ? '#ffe89c' : '#6b4d37'}" stroke="#5b3f28" stroke-width="4"/>
        ${isOpen ? `
          <circle cx="110" cy="84" r="34" fill="#fff6c7" opacity="0.9"/>
          <path d="M110 56 L116 74 L135 74 L120 85 L125 103 L110 92 L95 103 L100 85 L85 74 L104 74 Z" fill="#ffbe3b"/>
        ` : `
          <line x1="110" y1="28" x2="110" y2="145" stroke="#47301e" stroke-width="4"/>
          <circle cx="98" cy="92" r="6" fill="#ffbe3b"/>
          <circle cx="122" cy="92" r="6" fill="#ffbe3b"/>
          <rect x="96" y="70" width="28" height="22" rx="5" fill="#9eaac0" stroke="#4d576a" stroke-width="3"/>
          <path d="M102 70 V62 Q110 54 118 62 V70" fill="none" stroke="#4d576a" stroke-width="4"/>
        `}
      </svg>`;
    }
  };

  /* ---------------------------------------------------------
     GAME DATA (Exact requirements from user prompt)
     --------------------------------------------------------- */
  const LEVELS = [
    { level: 1, title: 'Pemula Seni', minXp: 0 },
    { level: 2, title: 'Penjelajah Garis', minXp: 100 },
    { level: 3, title: 'Ahli Bidang', minXp: 200 },
    { level: 4, title: 'Penjaga Warna', minXp: 300 },
    { level: 5, title: 'Pahlawan Seni Rupa', minXp: 400 }
  ];

  const MISSIONS = [
    {
      id: 1,
      slug: 'desa-seni',
      name: 'Desa Seni',
      subtitle: 'Mengenal Seni Rupa Dua Dimensi',
      bg: 'assets/scene_desa_seni.jpg',
      mapPos: { x: 27, y: 76 },
      introDialog: 'Bantu Nara mengumpulkan 3 benda seni yang tersebar di Desa Seni: gambar rumah, lukisan, dan gambar bunga!',
      lessonTitle: '✨ Kekuatan Seni 1 Terbuka!',
      lessonText: 'Seni rupa dua dimensi adalah karya seni yang memiliki panjang dan lebar.',
      quiz: {
        question: 'Karya seni dua dimensi memiliki ...',
        options: [
          { letter: 'A', text: 'Panjang dan lebar' },
          { letter: 'B', text: 'Panjang saja' },
          { letter: 'C', text: 'Volume nyata' }
        ],
        answer: 'A',
        hint: 'Ingat penjelasan Nara ya! Karya seni dua dimensi seperti gambar dan lukisan memiliki dua ukuran, yaitu panjang dan lebar.'
      }
    },
    {
      id: 2,
      slug: 'hutan-garis',
      name: 'Hutan Garis',
      subtitle: 'Mengenal Garis',
      bg: 'assets/scene_hutan_garis.jpg',
      mapPos: { x: 27, y: 35 },
      introDialog: 'Kita harus melewati jembatan ajaib! Ikuti petunjuk Nara dan pilih jalur pola garis yang tepat.',
      lessonTitle: '✨ Jembatan Ajaib Terlewati!',
      lessonText: 'Ada garis lurus (tidak berbelok), garis lengkung (melengkung lembut), dan garis zig-zag (berbelok tajam)!',
      quiz: {
        question: 'Garis yang tidak berbelok disebut ...',
        options: [
          { letter: 'A', text: 'Lurus' },
          { letter: 'B', text: 'Zig-zag' },
          { letter: 'C', text: 'Lengkung' }
        ],
        answer: 'A',
        hint: 'Coba bayangkan jalan yang datar tanpa belokan sama sekali. Namanya garis l...!'
      }
    },
    {
      id: 3,
      slug: 'lembah-bidang',
      name: 'Lembah Bidang',
      subtitle: 'Mengenal Bentuk Bidang',
      bg: 'assets/scene_lembah_bidang.jpg',
      mapPos: { x: 52, y: 44 },
      introDialog: 'Ayo bantu membangun rumah ajaib menggunakan potongan bentuk geometri sesuai permintaan Nara!',
      lessonTitle: '✨ Rumah Ajaib Selesai!',
      lessonText: 'Segitiga, persegi, persegi panjang, dan lingkaran adalah contoh bentuk bidang datar.',
      quiz: {
        question: 'Contoh bidang adalah ...',
        options: [
          { letter: 'A', text: 'Warna merah' },
          { letter: 'B', text: 'Pensil' },
          { letter: 'C', text: 'Segitiga' }
        ],
        answer: 'C',
        hint: 'Merah adalah warna, pensil adalah benda tulis. Yang termasuk bentuk bidang adalah atap rumah tadi!'
      }
    },
    {
      id: 4,
      slug: 'taman-warna',
      name: 'Taman Warna',
      subtitle: 'Mengenal Warna Senada',
      bg: 'assets/scene_taman_warna.jpg',
      mapPos: { x: 72, y: 65 },
      introDialog: 'Taman kehilangan warna! Ketuk dua bunga yang memiliki warna senada (sejenis) agar taman kembali berwarna.',
      lessonTitle: '✨ Taman Kembali Bercahaya!',
      lessonText: 'Warna senada adalah warna yang sejenis dan tampak serasi, seperti merah dan merah muda!',
      quiz: {
        question: 'Contoh warna senada adalah ...',
        options: [
          { letter: 'A', text: 'Biru dan jingga' },
          { letter: 'B', text: 'Merah dan merah muda' },
          { letter: 'C', text: 'Kuning dan ungu' }
        ],
        answer: 'B',
        hint: 'Warna senada itu warnanya mirip atau sejenis, seperti dua bunga yang tadi kamu pasangkan!'
      }
    },
    {
      id: 5,
      slug: 'kastil-karya',
      name: 'Kastil Karya',
      subtitle: 'Tantangan Evaluasi Akhir',
      bg: 'assets/scene_kastil_karya.jpg',
      mapPos: { x: 76, y: 24 },
      introDialog: 'Kumpulkan 3 bahan ajaib untuk membuka gerbang Kastil Karya: pensil ajaib, kuas warna, dan kertas gambar!',
      lessonTitle: '⚔️ Gerbang Terbuka!',
      lessonText: 'Monster Kabut muncul! Jawab soal terakhir untuk mengalahkannya dan menyelamatkan Kerajaan Warna!',
      quiz: {
        question: 'Contoh karya seni dua dimensi adalah ...',
        options: [
          { letter: 'A', text: 'Bola dan kotak nyata' },
          { letter: 'B', text: 'Gambar dan lukisan' },
          { letter: 'C', text: 'Gelas nyata' }
        ],
        answer: 'B',
        hint: 'Ingat! Karya seni dua dimensi hanya punya panjang dan lebar (datar), bukan benda nyata yang punya ruang.'
      }
    }
  ];

  /* ---------------------------------------------------------
     STATE MANAGEMENT (Persisted in sessionStorage)
     --------------------------------------------------------- */
  function defaultState() {
    return {
      screen: 'opening',
      playerName: '',
      character: 'boy',
      xp: 0,
      completedMissions: [], // array of mission IDs [1,2,3,4,5]
      correctAnswers: [],    // array of mission IDs answered correctly
      currentMissionId: null
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return { ...defaultState(), ...parsed };
      }
    } catch (_) {}
    return defaultState();
  }

  function saveState() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function getLevelInfo(xp) {
    let info = LEVELS[0];
    for (const lv of LEVELS) {
      if (xp >= lv.minXp) info = lv;
    }
    return info;
  }

  function getAvatarSrc() {
    return state.character === 'girl' ? 'assets/char_girl.jpg' : 'assets/char_boy.jpg';
  }

  function isMissionUnlocked(id) {
    if (id === 1) return true;
    return state.completedMissions.includes(id - 1);
  }

  /* ---------------------------------------------------------
     FX PARTICLE & CONFETTI CANVAS
     --------------------------------------------------------- */
  const fxCanvas = document.getElementById('fx-canvas');
  const fxCtx = fxCanvas.getContext('2d');
  let particles = [];
  let fxRaf = null;

  function resizeFx() {
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeFx);
  resizeFx();

  function spawnBurst(x, y, count = 26, colors = ['#ffd154', '#ff6b6b', '#32d9ca', '#52b0ff', '#a8ff78']) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 2.5 + Math.random() * 5.8;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        size: 5 + Math.random() * 7,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        decay: 0.016 + Math.random() * 0.016,
        gravity: 0.14,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25
      });
    }
    if (!fxRaf) loopFx();
  }

  function spawnConfettiRain() {
    const colors = ['#ff6b6b', '#ffd154', '#32d9ca', '#52b0ff', '#b86bff', '#45c46a'];
    for (let i = 0; i < 95; i++) {
      particles.push({
        x: Math.random() * fxCanvas.width,
        y: -20 - Math.random() * 240,
        vx: (Math.random() - 0.5) * 3.2,
        vy: 2.2 + Math.random() * 3.8,
        size: 7 + Math.random() * 7,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
        decay: 0.0055 + Math.random() * 0.004,
        gravity: 0.04,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.18
      });
    }
    if (!fxRaf) loopFx();
  }

  function loopFx() {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    particles = particles.filter(p => p.life > 0);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.life -= p.decay;
      p.rot += p.vrot;
      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, p.life);
      fxCtx.translate(p.x, p.y);
      fxCtx.rotate(p.rot);
      fxCtx.fillStyle = p.color;
      fxCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      fxCtx.restore();
    }
    if (particles.length > 0) {
      fxRaf = requestAnimationFrame(loopFx);
    } else {
      fxRaf = null;
    }
  }

  function burstCenter() {
    spawnBurst(window.innerWidth / 2, window.innerHeight * 0.42, 34);
  }

  /* ---------------------------------------------------------
     DOM HELPERS & SCREEN NAVIGATION
     --------------------------------------------------------- */
  const screens = {
    opening: document.getElementById('screen-opening'),
    character: document.getElementById('screen-character'),
    arrival: document.getElementById('screen-arrival'),
    map: document.getElementById('screen-map'),
    mission: document.getElementById('screen-mission'),
    victory: document.getElementById('screen-victory')
  };
  const hud = document.getElementById('rpg-hud');

  function showScreen(name) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[name].classList.add('active');
    state.screen = name;
    saveState();

    const showHud = ['map', 'mission', 'victory'].includes(name);
    hud.classList.toggle('hidden', !showHud);
    updateHud();

    if (name === 'map') renderWorldMap();
    if (name === 'victory') renderVictory();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function updateHud() {
    const lv = getLevelInfo(state.xp);
    const stars = state.completedMissions.length;
    document.getElementById('hud-avatar').src = getAvatarSrc();
    document.getElementById('hud-name').textContent = state.playerName || 'Petualang';
    document.getElementById('hud-level').textContent = `Lv. ${lv.level} • ${lv.title}`;
    document.getElementById('hud-xp-text').textContent = `${state.xp} / 500 XP`;
    const pct = Math.min(100, (state.xp / 500) * 100);
    document.getElementById('hud-xp-fill').style.width = `${pct}%`;
    document.getElementById('hud-xp-bar').setAttribute('aria-valuenow', String(state.xp));
    document.getElementById('hud-stars').textContent = `⭐ ${stars}/5`;
    document.getElementById('hud-music-btn').textContent = window.fantasyAudio.isMuted ? '🔇' : '🔊';
  }

  function createOpeningSparkles() {
    const container = document.getElementById('opening-sparkles');
    if (!container) return;
    container.innerHTML = '';
    for (let i = 0; i < 20; i++) {
      const dot = document.createElement('span');
      dot.className = 'sparkle-dot';
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${10 + Math.random() * 82}%`;
      dot.style.animationDelay = `${Math.random() * 4.5}s`;
      dot.style.animationDuration = `${3.5 + Math.random() * 3.5}s`;
      const size = 6 + Math.random() * 10;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      container.appendChild(dot);
    }
  }

  function setMissionSpeaker(speaker, text) {
    const avatarWrap = document.getElementById('mission-speaker-avatar');
    const nameEl = document.getElementById('mission-speaker-name');
    const textEl = document.getElementById('mission-dialog-text');
    nameEl.className = 'dialog-speaker';

    if (speaker === 'monster') {
      avatarWrap.innerHTML = SVG.monster();
      nameEl.textContent = 'Monster Kabut';
      nameEl.classList.add('monster');
    } else if (speaker === 'king') {
      avatarWrap.innerHTML = SVG.king();
      nameEl.textContent = 'Raja Warna';
      nameEl.classList.add('king');
    } else {
      avatarWrap.innerHTML = `<img src="assets/char_nara.jpg" alt="Peri Nara" />`;
      nameEl.textContent = 'Peri Nara';
      nameEl.classList.add('nara');
    }
    textEl.textContent = text;
  }

  /* ---------------------------------------------------------
     MODALS
     --------------------------------------------------------- */
  function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
  }
  function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
  }

  function openProfileModal() {
    const lv = getLevelInfo(state.xp);
    const doneCount = state.completedMissions.length;
    document.getElementById('profile-img').src = getAvatarSrc();
    document.getElementById('profile-name').textContent = state.playerName || 'Petualang';
    document.getElementById('profile-level').textContent = `Level ${lv.level}: ${lv.title}`;
    document.getElementById('profile-xp').textContent = `${state.xp} XP`;
    document.getElementById('profile-stars').textContent = `⭐ ${doneCount}/5`;
    document.getElementById('profile-correct').textContent = `${state.correctAnswers.length}/5`;
    document.getElementById('profile-missions-text').textContent = `${doneCount} dari 5 misi selesai`;
    document.getElementById('profile-missions-fill').style.width = `${(doneCount / 5) * 100}%`;
    openModal('modal-profile');
  }

  function showLessonModal(title, text, btnText, onContinue) {
    document.getElementById('lesson-title').textContent = title;
    document.getElementById('lesson-body').textContent = text;
    const btn = document.getElementById('btn-lesson-continue');
    btn.textContent = btnText;
    btn.onclick = () => {
      window.fantasyAudio.click();
      closeModal('modal-lesson');
      if (onContinue) onContinue();
    };
    openModal('modal-lesson');
  }

  function resetGame() {
    state = defaultState();
    saveState();
    document.getElementById('player-name-input').value = '';
    document.querySelectorAll('.char-card').forEach(c => {
      c.classList.toggle('selected', c.dataset.char === 'boy');
    });
    closeModal('modal-confirm-reset');
    closeModal('modal-profile');
    showScreen('opening');
  }

  /* ---------------------------------------------------------
     WORLD MAP RENDERING
     --------------------------------------------------------- */
  function renderWorldMap() {
    const nodesLayer = document.getElementById('map-nodes-layer');
    const pathsSvg = document.getElementById('map-paths-svg');
    const listFallback = document.getElementById('map-list-fallback');
    nodesLayer.innerHTML = '';
    listFallback.innerHTML = '';

    // Draw golden dotted connecting paths between the 5 landmarks
    let pathHtml = '';
    for (let i = 0; i < MISSIONS.length - 1; i++) {
      const a = MISSIONS[i].mapPos;
      const b = MISSIONS[i + 1].mapPos;
      const unlocked = state.completedMissions.includes(MISSIONS[i].id);
      pathHtml += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"
        stroke="${unlocked ? '#ffd154' : 'rgba(255,255,255,0.62)'}"
        stroke-width="1.1" stroke-dasharray="2.4 1.8" stroke-linecap="round" />`;
    }
    pathsSvg.innerHTML = pathHtml;

    // Subtitle guidance
    const nextMission = MISSIONS.find(m => !state.completedMissions.includes(m.id));
    document.getElementById('map-subtitle').textContent = nextMission
      ? `Misi berikutnya: ${nextMission.name} — ${nextMission.subtitle}!`
      : 'Semua misi selesai! Klik Kastil Karya atau Lihat Penghargaan!';

    document.getElementById('btn-map-victory').classList.toggle('hidden', state.completedMissions.length < 5);

    MISSIONS.forEach(m => {
      const completed = state.completedMissions.includes(m.id);
      const unlocked = isMissionUnlocked(m.id);
      const isCurrent = unlocked && !completed;
      const statusText = completed ? 'Selesai ⭐' : (unlocked ? 'Siap Dimainkan' : 'Terkunci 🔒');

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `map-node ${completed ? 'completed' : ''} ${isCurrent ? 'current' : ''} ${!unlocked ? 'locked' : ''}`;
      btn.style.left = `${m.mapPos.x}%`;
      btn.style.top = `${m.mapPos.y}%`;
      btn.id = `map-node-${m.id}`;
      btn.setAttribute('aria-label', `${m.name} - ${statusText}`);
      btn.innerHTML = `
        <div class="node-emblem">
          <img src="${m.bg}" alt="${m.name}" />
          ${!unlocked ? `<div class="node-overlay-icon">🔒</div>` : ''}
          ${completed ? `<div class="node-overlay-icon" style="background: rgba(37,141,67,0.38);">⭐</div>` : ''}
        </div>
        <span class="node-num">${completed ? '✓' : m.id}</span>
        <div class="node-label-card">
          <div class="node-title">${m.name}</div>
          <div class="node-status">${statusText}</div>
        </div>
      `;
      btn.addEventListener('click', () => {
        if (!unlocked) {
          window.fantasyAudio.wrong();
          return;
        }
        window.fantasyAudio.click();
        startMission(m.id);
      });
      nodesLayer.appendChild(btn);

      // Mobile list item
      const item = document.createElement('button');
      item.type = 'button';
      item.className = `map-list-item ${!unlocked ? 'locked' : ''}`;
      item.innerHTML = `
        <img src="${m.bg}" alt="${m.name}" />
        <div>
          <strong>${m.id}. ${m.name}</strong>
          <span>${m.subtitle} • ${statusText}</span>
        </div>
      `;
      item.addEventListener('click', () => {
        if (!unlocked) {
          window.fantasyAudio.wrong();
          return;
        }
        window.fantasyAudio.click();
        startMission(m.id);
      });
      listFallback.appendChild(item);
    });
  }

  /* ---------------------------------------------------------
     MISSION ENGINE
     --------------------------------------------------------- */
  function startMission(id) {
    const mission = MISSIONS.find(m => m.id === id);
    if (!mission) return;
    state.currentMissionId = id;
    document.getElementById('mission-page-bg').src = mission.bg;
    const arenaBg = document.getElementById('mission-arena-bg');
    arenaBg.src = mission.bg;
    arenaBg.classList.toggle('muted-garden', id === 4);

    document.getElementById('mission-num-badge').textContent = `MISI ${mission.id}`;
    document.getElementById('mission-title').textContent = mission.name;
    document.getElementById('mission-phase-pill').textContent = 'Bagian A • Tantangan Petualangan';
    setMissionSpeaker('nara', mission.introDialog);

    showScreen('mission');

    const layer = document.getElementById('mission-interactive-layer');
    layer.innerHTML = '';

    if (id === 1) runMission1Challenge(layer, mission);
    else if (id === 2) runMission2Challenge(layer, mission);
    else if (id === 3) runMission3Challenge(layer, mission);
    else if (id === 4) runMission4Challenge(layer, mission);
    else if (id === 5) runMission5Challenge(layer, mission);
  }

  function makeWalker(layer, startX = 50) {
    const walker = document.createElement('div');
    walker.className = 'scene-hero-walker';
    walker.style.left = `${startX}%`;
    walker.innerHTML = `<img src="${getAvatarSrc()}" alt="Karakter" />`;
    layer.appendChild(walker);
    return (targetX) => {
      walker.style.left = `${targetX}%`;
      walker.classList.remove('hopping');
      void walker.offsetWidth;
      walker.classList.add('hopping');
      window.fantasyAudio.hop();
    };
  }

  /* ---- MISI 1: DESA SENI ---- */
  function runMission1Challenge(layer, mission) {
    const items = [
      { id: 'rumah', label: 'Gambar Rumah', svg: SVG.itemRumah(), x: 20, y: 54 },
      { id: 'lukisan', label: 'Lukisan', svg: SVG.itemLukisan(), x: 52, y: 36 },
      { id: 'bunga', label: 'Gambar Bunga', svg: SVG.itemBunga(), x: 80, y: 58 }
    ];
    const found = new Set();

    const chips = document.createElement('div');
    chips.className = 'collect-progress';
    chips.innerHTML = items.map(it =>
      `<span class="collect-chip" id="chip-${it.id}">○ ${it.label}</span>`
    ).join('');
    layer.appendChild(chips);

    const stage = document.createElement('div');
    stage.className = 'scatter-stage';
    layer.appendChild(stage);

    const moveHero = makeWalker(stage, 50);

    items.forEach(it => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'collectible-btn';
      btn.style.left = `${it.x}%`;
      btn.style.top = `${it.y}%`;
      btn.id = `collect-${it.id}`;
      btn.innerHTML = `${it.svg}<span class="collectible-label">${it.label}</span>`;
      btn.addEventListener('click', (e) => {
        if (found.has(it.id)) return;
        found.add(it.id);
        moveHero(it.x);
        btn.classList.add('collected');
        document.getElementById(`chip-${it.id}`).classList.add('found');
        document.getElementById(`chip-${it.id}`).textContent = `✓ ${it.label}`;
        const rect = btn.getBoundingClientRect();
        spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
        window.fantasyAudio.collect();
        setMissionSpeaker('nara', `Hebat! Kamu menemukan ${it.label}! (${found.size}/3 terkumpul)`);

        if (found.size === items.length) {
          setTimeout(() => {
            showLessonModal(mission.lessonTitle, mission.lessonText, 'Lanjut ke Soal!', () => {
              renderQuizPhase(layer, mission);
            });
          }, 650);
        }
      });
      stage.appendChild(btn);
    });
  }

  /* ---- MISI 2: HUTAN GARIS ---- */
  function runMission2Challenge(layer, mission) {
    const steps = [
      { target: 'lurus', prompt: 'Langkah 1/3: Pilih jalur GARIS LURUS (tidak berbelok)!' },
      { target: 'lengkung', prompt: 'Langkah 2/3: Pilih jalur GARIS LENGKUNG (melengkung lembut)!' },
      { target: 'zigzag', prompt: 'Langkah 3/3: Pilih jalur GARIS ZIG-ZAG (berbelok tajam)!' }
    ];
    let stepIdx = 0;

    const stage = document.createElement('div');
    stage.className = 'bridge-stage';

    const promptCard = document.createElement('div');
    promptCard.className = 'bridge-prompt-card';
    promptCard.textContent = steps[0].prompt;
    stage.appendChild(promptCard);

    const grid = document.createElement('div');
    grid.className = 'bridge-paths';

    const choices = [
      { id: 'lurus', label: 'Garis Lurus' },
      { id: 'lengkung', label: 'Garis Lengkung' },
      { id: 'zigzag', label: 'Garis Zig-zag' }
    ];

    choices.forEach(ch => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'bridge-card';
      card.id = `bridge-${ch.id}`;
      card.innerHTML = `${SVG.linePath(ch.id)}<span class="bridge-card-label">${ch.label}</span>`;
      card.addEventListener('click', () => {
        const expected = steps[stepIdx].target;
        if (ch.id === expected) {
          card.classList.add('correct-flash');
          const rect = card.getBoundingClientRect();
          spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 20);
          window.fantasyAudio.collect();
          stepIdx++;
          setTimeout(() => card.classList.remove('correct-flash'), 450);

          if (stepIdx < steps.length) {
            promptCard.textContent = steps[stepIdx].prompt;
            setMissionSpeaker('nara', `Keren! Sekarang ikuti petunjuk berikutnya: ${steps[stepIdx].prompt}`);
          } else {
            promptCard.textContent = '🎉 Semua jembatan ajaib berhasil dilewati!';
            setTimeout(() => {
              showLessonModal(mission.lessonTitle, mission.lessonText, 'Lanjut ke Soal!', () => {
                renderQuizPhase(layer, mission);
              });
            }, 600);
          }
        } else {
          card.classList.add('wrong-shake');
          window.fantasyAudio.wrong();
          setTimeout(() => card.classList.remove('wrong-shake'), 420);
          const hints = {
            lurus: 'Ayo coba lagi! Garis lurus bentuknya datar dan tidak berbelok.',
            lengkung: 'Hampir tepat! Garis lengkung bentuknya melengkung lembut seperti ombak.',
            zigzag: 'Belum tepat ya! Garis zig-zag bentuknya berbelok tajam naik turun.'
          };
          setMissionSpeaker('nara', hints[expected]);
        }
      });
      grid.appendChild(card);
    });

    stage.appendChild(grid);
    layer.appendChild(stage);
  }

  /* ---- MISI 3: LEMBAH BIDANG ---- */
  function runMission3Challenge(layer, mission) {
    const buildOrder = [
      { id: 'persegi', label: 'Persegi', ask: 'Pertama, pilih bentuk PERSEGI untuk dinding rumah!' },
      { id: 'segitiga', label: 'Segitiga', ask: 'Bagus! Sekarang pilih bentuk SEGITIGA untuk atap rumah!' },
      { id: 'persegi-panjang', label: 'Persegi Panjang', ask: 'Hebat! Pilih PERSEGI PANJANG untuk pintu rumah!' },
      { id: 'lingkaran', label: 'Lingkaran', ask: 'Terakhir, pilih LINGKARAN untuk jendela bulat!' }
    ];
    let stepIdx = 0;
    const placed = new Set();

    const layout = document.createElement('div');
    layout.className = 'builder-layout';

    const blueprint = document.createElement('div');
    blueprint.className = 'house-blueprint';

    function renderHouseSvg() {
      blueprint.innerHTML = `
        <svg viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="185" width="260" height="35" rx="10" fill="#7bd67f"/>
          <!-- Wall: Persegi -->
          ${placed.has('persegi')
            ? `<rect x="65" y="95" width="130" height="100" rx="4" fill="#ffbe3b" stroke="#cf8700" stroke-width="4"/>`
            : `<rect x="65" y="95" width="130" height="100" rx="4" fill="rgba(255,190,59,0.16)" stroke="#cf8700" stroke-width="3" stroke-dasharray="8 6"/>`}
          <!-- Roof: Segitiga -->
          ${placed.has('segitiga')
            ? `<polygon points="48,96 130,22 212,96" fill="#ff6b6b" stroke="#b93838" stroke-width="4" stroke-linejoin="round"/>`
            : `<polygon points="48,96 130,22 212,96" fill="rgba(255,107,107,0.16)" stroke="#b93838" stroke-width="3" stroke-dasharray="8 6"/>`}
          <!-- Door: Persegi Panjang -->
          ${placed.has('persegi-panjang')
            ? `<rect x="112" y="135" width="36" height="60" rx="4" fill="#32d9ca" stroke="#0d9185" stroke-width="4"/>
               <circle cx="140" cy="167" r="3.5" fill="#fff3c4"/>`
            : `<rect x="112" y="135" width="36" height="60" rx="4" fill="rgba(50,217,202,0.16)" stroke="#0d9185" stroke-width="3" stroke-dasharray="6 5"/>`}
          <!-- Window: Lingkaran -->
          ${placed.has('lingkaran')
            ? `<circle cx="130" cy="70" r="16" fill="#52b0ff" stroke="#1b72c9" stroke-width="4"/>
               <line x1="116" y1="70" x2="144" y2="70" stroke="#fff" stroke-width="2.5"/>
               <line x1="130" y1="56" x2="130" y2="84" stroke="#fff" stroke-width="2.5"/>`
            : `<circle cx="130" cy="70" r="16" fill="rgba(82,176,255,0.16)" stroke="#1b72c9" stroke-width="3" stroke-dasharray="6 5"/>`}
        </svg>
        <div style="font-family: var(--font-display); font-weight: 700; color: var(--ink-soft); margin-top: 6px;">
          Bagian terpasang: ${placed.size} / 4
        </div>
      `;
    }
    renderHouseSvg();

    const tray = document.createElement('div');
    tray.className = 'shapes-tray';
    const trayTitle = document.createElement('div');
    trayTitle.className = 'shapes-tray-title';
    trayTitle.textContent = buildOrder[0].ask;
    tray.appendChild(trayTitle);
    setMissionSpeaker('nara', buildOrder[0].ask);

    const grid = document.createElement('div');
    grid.className = 'shapes-grid';

    const displayShapes = [
      { id: 'segitiga', label: 'Segitiga' },
      { id: 'lingkaran', label: 'Lingkaran' },
      { id: 'persegi', label: 'Persegi' },
      { id: 'persegi-panjang', label: 'Persegi Panjang' }
    ];

    displayShapes.forEach(sh => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'shape-btn';
      btn.id = `shape-${sh.id}`;
      btn.innerHTML = `${SVG.shapeIcon(sh.id)}<span>${sh.label}</span>`;
      btn.addEventListener('click', () => {
        if (placed.has(sh.id)) return;
        const expected = buildOrder[stepIdx];
        if (sh.id === expected.id) {
          placed.add(sh.id);
          btn.classList.add('used');
          btn.disabled = true;
          renderHouseSvg();
          const rect = btn.getBoundingClientRect();
          spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
          window.fantasyAudio.collect();
          stepIdx++;

          if (stepIdx < buildOrder.length) {
            trayTitle.textContent = buildOrder[stepIdx].ask;
            setMissionSpeaker('nara', buildOrder[stepIdx].ask);
          } else {
            trayTitle.textContent = '🏠 Rumah ajaib selesai dibangun!';
            setTimeout(() => {
              showLessonModal(mission.lessonTitle, mission.lessonText, 'Lanjut ke Soal!', () => {
                renderQuizPhase(layer, mission);
              });
            }, 600);
          }
        } else {
          btn.classList.add('wrong-shake');
          window.fantasyAudio.wrong();
          setTimeout(() => btn.classList.remove('wrong-shake'), 420);
          setMissionSpeaker('nara', `Belum tepat ya! Sekarang Nara meminta bentuk ${expected.label}. Coba cari lagi!`);
        }
      });
      grid.appendChild(btn);
    });

    tray.appendChild(grid);
    layout.appendChild(blueprint);
    layout.appendChild(tray);
    layer.appendChild(layout);
  }

  /* ---- MISI 4: TAMAN WARNA ---- */
  function runMission4Challenge(layer, mission) {
    const flowers = [
      { uid: 'r1', pair: 'merah', label: 'Merah', petal: '#ff3b3b', center: '#ffe066' },
      { uid: 'b1', pair: 'biru', label: 'Biru', petal: '#2e86ff', center: '#fff08a' },
      { uid: 'r2', pair: 'merah', label: 'Merah Muda', petal: '#ff96ba', center: '#ffe066' },
      { uid: 'y1', pair: 'kuning', label: 'Kuning', petal: '#ffd426', center: '#ff9b42' },
      { uid: 'g1', pair: 'hijau', label: 'Hijau Tua', petal: '#28a745', center: '#fff176' },
      { uid: 'b2', pair: 'biru', label: 'Biru Muda', petal: '#7fd1ff', center: '#fff08a' },
      { uid: 'g2', pair: 'hijau', label: 'Hijau Muda', petal: '#7be495', center: '#fff176' },
      { uid: 'y2', pair: 'kuning', label: 'Kuning Muda', petal: '#fff099', center: '#ff9b42' }
    ];

    let selectedBtn = null;
    let selectedData = null;
    let matchedPairs = 0;

    const stage = document.createElement('div');
    stage.className = 'garden-stage';

    const statusCard = document.createElement('div');
    statusCard.className = 'bridge-prompt-card';
    statusCard.textContent = `Pasangan warna senada terkumpul: 0 / 4`;
    stage.appendChild(statusCard);

    const grid = document.createElement('div');
    grid.className = 'flower-grid';

    flowers.forEach(fl => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'flower-card';
      card.id = `flower-${fl.uid}`;
      card.innerHTML = `${SVG.flower(fl.petal, fl.center)}<span>${fl.label}</span>`;
      card.addEventListener('click', () => {
        if (card.classList.contains('matched')) return;
        if (selectedBtn === card) {
          card.classList.remove('selected');
          selectedBtn = null;
          selectedData = null;
          return;
        }
        window.fantasyAudio.click();

        if (!selectedBtn) {
          selectedBtn = card;
          selectedData = fl;
          card.classList.add('selected');
          setMissionSpeaker('nara', `Kamu memilih bunga ${fl.label}. Cari pasangannya yang warnanya senada!`);
          return;
        }

        if (selectedData.pair === fl.pair) {
          selectedBtn.classList.remove('selected');
          selectedBtn.classList.add('matched');
          card.classList.add('matched');
          matchedPairs++;
          const rect = card.getBoundingClientRect();
          spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 24, [fl.petal, selectedData.petal, '#fff']);
          window.fantasyAudio.bloom();
          statusCard.textContent = `Pasangan warna senada terkumpul: ${matchedPairs} / 4`;
          setMissionSpeaker('nara', `Indah sekali! ${selectedData.label} dan ${fl.label} adalah warna senada!`);
          selectedBtn = null;
          selectedData = null;

          // Gradually restore garden saturation!
          if (matchedPairs >= 2) {
            document.getElementById('mission-arena-bg').style.filter = `saturate(${0.22 + matchedPairs * 0.25})`;
          }

          if (matchedPairs === 4) {
            document.getElementById('mission-arena-bg').classList.remove('muted-garden');
            document.getElementById('mission-arena-bg').style.filter = '';
            setTimeout(() => {
              showLessonModal(mission.lessonTitle, mission.lessonText, 'Lanjut ke Soal!', () => {
                renderQuizPhase(layer, mission);
              });
            }, 650);
          }
        } else {
          const prev = selectedBtn;
          prev.classList.remove('selected');
          prev.classList.add('wrong-shake');
          card.classList.add('wrong-shake');
          window.fantasyAudio.wrong();
          setTimeout(() => {
            prev.classList.remove('wrong-shake');
            card.classList.remove('wrong-shake');
          }, 420);
          setMissionSpeaker('nara', `${selectedData.label} dan ${fl.label} belum senada. Cari warna yang mirip/sejenis ya!`);
          selectedBtn = null;
          selectedData = null;
        }
      });
      grid.appendChild(card);
    });

    stage.appendChild(grid);
    layer.appendChild(stage);
  }

  /* ---- MISI 5: KASTIL KARYA ---- */
  function runMission5Challenge(layer, mission) {
    const items = [
      { id: 'pensil', label: 'Pensil Ajaib', svg: SVG.toolPensil(), x: 20, y: 34 },
      { id: 'kuas', label: 'Kuas Warna', svg: SVG.toolKuas(), x: 52, y: 28 },
      { id: 'kertas', label: 'Kertas Gambar', svg: SVG.toolKertas(), x: 80, y: 34 }
    ];
    const found = new Set();

    const gateWrap = document.createElement('div');
    gateWrap.className = 'gate-visual-wrap';
    gateWrap.innerHTML = SVG.castleGate(false);
    layer.appendChild(gateWrap);

    const chips = document.createElement('div');
    chips.className = 'collect-progress';
    chips.innerHTML = items.map(it =>
      `<span class="collect-chip" id="chip-${it.id}">○ ${it.label}</span>`
    ).join('');
    layer.appendChild(chips);

    const stage = document.createElement('div');
    stage.className = 'scatter-stage';
    stage.style.minHeight = '195px';
    layer.appendChild(stage);

    const moveHero = makeWalker(stage, 50);

    items.forEach(it => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'collectible-btn';
      btn.style.left = `${it.x}%`;
      btn.style.top = `${it.y}%`;
      btn.id = `collect-${it.id}`;
      btn.innerHTML = `${it.svg}<span class="collectible-label">${it.label}</span>`;
      btn.addEventListener('click', () => {
        if (found.has(it.id)) return;
        found.add(it.id);
        moveHero(it.x);
        btn.classList.add('collected');
        document.getElementById(`chip-${it.id}`).classList.add('found');
        document.getElementById(`chip-${it.id}`).textContent = `✓ ${it.label}`;
        const rect = btn.getBoundingClientRect();
        spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
        window.fantasyAudio.collect();
        setMissionSpeaker('nara', `Mantap! ${it.label} berhasil diambil! (${found.size}/3)`);

        if (found.size === items.length) {
          setTimeout(() => {
            window.fantasyAudio.gateOpen();
            gateWrap.innerHTML = SVG.castleGate(true);
            burstCenter();
            setTimeout(() => {
              showLessonModal(mission.lessonTitle, mission.lessonText, 'Hadapi Monster Kabut!', () => {
                renderQuizPhase(layer, mission, true);
              });
            }, 600);
          }, 450);
        }
      });
      stage.appendChild(btn);
    });
  }

  /* ---------------------------------------------------------
     QUIZ PHASE (Part B of Every Mission)
     --------------------------------------------------------- */
  function renderQuizPhase(layer, mission, withMonster = false) {
    document.getElementById('mission-phase-pill').textContent = 'Bagian B • Soal Pembelajaran';
    layer.innerHTML = '';

    let monsterEl = null;
    if (withMonster) {
      const mArena = document.createElement('div');
      mArena.className = 'monster-arena';
      monsterEl = document.createElement('div');
      monsterEl.className = 'monster-svg-wrap';
      monsterEl.innerHTML = SVG.monster();
      mArena.appendChild(monsterEl);
      layer.appendChild(mArena);
      setMissionSpeaker('monster', 'Buhahaha! Kamu tidak akan bisa mengalahkanku jika tidak tahu jawaban soal terakhir ini!');
    } else {
      setMissionSpeaker('nara', 'Tantangan berhasil! Sekarang jawab pertanyaan dari Nara untuk mendapatkan +100 XP dan 1 Bintang!');
    }

    const card = document.createElement('div');
    card.className = 'quiz-card';
    card.innerHTML = `
      <div class="quiz-question">${mission.quiz.question}</div>
      <div class="quiz-options" id="quiz-options"></div>
      <div id="quiz-feedback" class="hidden"></div>
    `;
    layer.appendChild(card);

    const optWrap = card.querySelector('#quiz-options');
    const feedback = card.querySelector('#quiz-feedback');
    let answeredCorrectly = false;

    mission.quiz.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-opt';
      btn.id = `quiz-opt-${opt.letter}`;
      btn.innerHTML = `<span class="quiz-opt-letter">${opt.letter}</span><span>${opt.text}</span>`;
      btn.addEventListener('click', () => {
        if (answeredCorrectly) return;

        if (opt.letter === mission.quiz.answer) {
          answeredCorrectly = true;
          btn.classList.add('correct');
          optWrap.querySelectorAll('button').forEach(b => b.disabled = true);

          if (monsterEl) monsterEl.classList.add('defeated');

          const isFirstClear = !state.completedMissions.includes(mission.id);
          if (!state.completedMissions.includes(mission.id)) {
            state.completedMissions.push(mission.id);
          }
          if (!state.correctAnswers.includes(mission.id)) {
            state.correctAnswers.push(mission.id);
            state.xp = Math.min(500, state.xp + 100);
          }
          saveState();
          updateHud();

          window.fantasyAudio.correct();
          burstCenter();
          feedback.className = 'quiz-feedback success';
          feedback.innerHTML = `🌟 Benar sekali! ${isFirstClear ? 'Kamu mendapat <strong>+100 XP</strong> dan <strong>+1 Bintang ⭐</strong>!' : 'Jawabanmu tepat!'}`;
          setMissionSpeaker('nara', withMonster
            ? 'YES! Monster Kabut berhasil dikalahkan! Kerajaan Warna kembali bersinar!'
            : 'Luar biasa! Kamu berhasil menyelesaikan misi ini!'
          );

          const nextBtn = document.createElement('button');
          nextBtn.type = 'button';
          nextBtn.className = 'rpg-btn rpg-btn-gold';
          nextBtn.style.alignSelf = 'center';
          nextBtn.style.marginTop = '6px';
          const allDone = state.completedMissions.length >= 5;
          nextBtn.textContent = allDone ? '🏆 Lihat Kerajaan & Penghargaan!' : '🗺️ Kembali ke Peta Dunia';
          nextBtn.addEventListener('click', () => {
            window.fantasyAudio.click();
            if (allDone && mission.id === 5) {
              showScreen('victory');
            } else {
              showScreen('map');
            }
          });
          card.appendChild(nextBtn);
        } else {
          btn.classList.add('wrong');
          window.fantasyAudio.wrong();
          setTimeout(() => btn.classList.remove('wrong'), 450);
          feedback.className = 'quiz-feedback hint';
          feedback.innerHTML = `💡 <span><strong>Petunjuk Nara:</strong> ${mission.quiz.hint}</span>`;
          setMissionSpeaker('nara', `Tidak apa-apa! Nyawamu tidak berkurang. ${mission.quiz.hint}`);
        }
      });
      optWrap.appendChild(btn);
    });
  }

  /* ---------------------------------------------------------
     VICTORY SCREEN
     --------------------------------------------------------- */
  function renderVictory() {
    document.getElementById('victory-king-wrap').innerHTML = SVG.king();
    document.getElementById('victory-dialog-king').innerHTML = SVG.king();
    document.getElementById('victory-hero-img').src = getAvatarSrc();

    const pName = state.playerName || 'Petualang';
    document.getElementById('victory-name-inline').textContent = pName;
    document.getElementById('v-player-name').textContent = pName;
    document.getElementById('v-total-xp').textContent = `${state.xp} XP`;
    document.getElementById('v-total-stars').textContent = `⭐ ${state.completedMissions.length}/5`;
    document.getElementById('v-correct-count').textContent = `${state.correctAnswers.length}/5`;

    const list = document.getElementById('victory-missions-list');
    list.innerHTML = MISSIONS.map(m =>
      `<div class="victory-mission-pill">✓ ${m.name}</div>`
    ).join('');

    window.fantasyAudio.victory();
    spawnConfettiRain();
  }

  /* ---------------------------------------------------------
     INITIALIZE EVENT LISTENERS
     --------------------------------------------------------- */
  function init() {
    createOpeningSparkles();
    document.getElementById('opening-king-avatar').innerHTML = SVG.king();

    // First user gesture unlocks Web Audio API softly
    const unlockAudio = () => {
      window.fantasyAudio.ensureContext();
      if (!window.fantasyAudio.isMuted && !window.fantasyAudio.musicPlaying) {
        window.fantasyAudio.startMusic();
      }
      document.removeEventListener('pointerdown', unlockAudio);
    };
    document.addEventListener('pointerdown', unlockAudio, { once: true });

    // Opening Buttons
    document.getElementById('btn-start-adventure').addEventListener('click', () => {
      window.fantasyAudio.click();
      if (state.playerName && state.completedMissions.length > 0) {
        showScreen('map');
      } else {
        showScreen('character');
      }
    });
    document.getElementById('btn-open-guide').addEventListener('click', () => {
      window.fantasyAudio.click();
      openModal('modal-guide');
    });
    document.getElementById('btn-open-profile').addEventListener('click', () => {
      window.fantasyAudio.click();
      openProfileModal();
    });

    // Character Selection
    document.querySelectorAll('.char-card').forEach(card => {
      card.addEventListener('click', () => {
        window.fantasyAudio.click();
        document.querySelectorAll('.char-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        state.character = card.dataset.char;
        saveState();
      });
    });

    document.getElementById('btn-back-opening').addEventListener('click', () => {
      window.fantasyAudio.click();
      showScreen('opening');
    });

    const confirmCharacter = () => {
      const input = document.getElementById('player-name-input');
      const err = document.getElementById('name-error');
      const name = input.value.trim();
      if (!name) {
        window.fantasyAudio.wrong();
        err.textContent = 'Yuk, tulis nama petualangmu terlebih dahulu!';
        input.focus();
        return;
      }
      err.textContent = '';
      state.playerName = name;
      saveState();
      window.fantasyAudio.collect();

      document.getElementById('arrival-title').textContent = `Selamat Datang, ${name}!`;
      document.getElementById('arrival-hero-img').src = getAvatarSrc();
      document.getElementById('arrival-hero-name').textContent = name;
      document.getElementById('arrival-dialog').textContent =
        `"Hai, ${name}! Aku Nara, peri pemandumu. Ayo kita buka Peta Dunia dan mulai dari Desa Seni untuk mengembalikan lima kekuatan seni rupa!"`;
      showScreen('arrival');
      burstCenter();
    };

    document.getElementById('btn-confirm-character').addEventListener('click', confirmCharacter);
    document.getElementById('player-name-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') confirmCharacter();
    });

    document.getElementById('btn-go-map').addEventListener('click', () => {
      window.fantasyAudio.click();
      showScreen('map');
    });

    // HUD Controls
    document.getElementById('hud-profile-trigger').addEventListener('click', () => {
      window.fantasyAudio.click();
      openProfileModal();
    });
    document.getElementById('hud-map-btn').addEventListener('click', () => {
      window.fantasyAudio.click();
      showScreen('map');
    });
    document.getElementById('hud-music-btn').addEventListener('click', () => {
      const muted = window.fantasyAudio.toggleMute();
      document.getElementById('hud-music-btn').textContent = muted ? '🔇' : '🔊';
    });
    document.getElementById('hud-guide-btn').addEventListener('click', () => {
      window.fantasyAudio.click();
      openModal('modal-guide');
    });

    // Map Buttons
    document.getElementById('btn-map-home').addEventListener('click', () => {
      window.fantasyAudio.click();
      showScreen('opening');
    });
    document.getElementById('btn-map-victory').addEventListener('click', () => {
      window.fantasyAudio.click();
      showScreen('victory');
    });
    document.getElementById('btn-map-reset').addEventListener('click', () => {
      window.fantasyAudio.click();
      openModal('modal-confirm-reset');
    });

    // Mission Back Button
    document.getElementById('btn-mission-back-map').addEventListener('click', () => {
      window.fantasyAudio.click();
      showScreen('map');
    });

    // Victory Buttons
    document.getElementById('btn-victory-map').addEventListener('click', () => {
      window.fantasyAudio.click();
      showScreen('map');
    });
    document.getElementById('btn-victory-replay').addEventListener('click', () => {
      window.fantasyAudio.click();
      openModal('modal-confirm-reset');
    });

    // Modal Buttons
    document.getElementById('btn-close-guide').addEventListener('click', () => {
      window.fantasyAudio.click();
      closeModal('modal-guide');
    });
    document.getElementById('btn-close-profile').addEventListener('click', () => {
      window.fantasyAudio.click();
      closeModal('modal-profile');
    });
    document.getElementById('btn-profile-reset').addEventListener('click', () => {
      window.fantasyAudio.click();
      closeModal('modal-profile');
      openModal('modal-confirm-reset');
    });
    document.getElementById('btn-cancel-reset').addEventListener('click', () => {
      window.fantasyAudio.click();
      closeModal('modal-confirm-reset');
    });
    document.getElementById('btn-confirm-reset').addEventListener('click', () => {
      window.fantasyAudio.click();
      resetGame();
    });

    // Restore session screen gracefully
    if (state.playerName && ['map', 'victory'].includes(state.screen)) {
      showScreen(state.screen);
    } else if (state.screen === 'character') {
      showScreen('character');
    } else {
      showScreen('opening');
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
