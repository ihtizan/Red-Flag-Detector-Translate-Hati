// ==================== NAVIGASI HALAMAN TERPISAH (TANPA SCROLL PANJANG) ====================
let currentPageId = 'beranda';

function switchPage(pageKey) {
  const validPages = [
    'beranda',
    'tes-redflag',
    'cek-chat',
    'translate-hati',
    'kalkulator',
    'mini-games',
    'curhat-jurnal',
    'darurat',
  ];
  const target = validPages.includes(pageKey) ? pageKey : 'beranda';
  currentPageId = target;

  if (target !== 'mini-games' && gameActive) {
    gameActive = false;
    if (gameInterval) clearInterval(gameInterval);
  }

  document.querySelectorAll('.page-view').forEach((sec) => {
    sec.classList.add('hidden');
  });

  const activeSec = document.getElementById(`page-${target}`);
  if (activeSec) {
    activeSec.classList.remove('hidden');
  }

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    if (btn.getAttribute('data-nav') === target) {
      btn.classList.add('nav-tab-active');
    } else {
      btn.classList.remove('nav-tab-active');
    }
  });

  window.scrollTo({ top: 0, behavior: 'instant' });
}

// ==================== 1. MODE PENYAMARAN (PANIC BUTTON) ====================
let isStealthMode = false;

function toggleStealthMode() {
  isStealthMode = !isStealthMode;
  const overlay = document.getElementById('stealthOverlay');
  const mainApp = document.getElementById('mainApp');
  const label = document.getElementById('stealthBtnLabel');

  if (isStealthMode) {
    overlay.classList.remove('hidden');
    mainApp.classList.add('hidden');
    document.title = 'Teorema Pythagoras - Matematika Kelas X';
    label.textContent = 'KELUAR PENYAMARAN';
  } else {
    overlay.classList.add('hidden');
    mainApp.classList.remove('hidden');
    document.title = 'RED FLAG DETECTOR & TRANSLATE HATI';
    label.textContent = 'MODE PENYAMARAN';
  }
}

function calcPythagoras() {
  const a = parseFloat(document.getElementById('pythaA').value) || 0;
  const b = parseFloat(document.getElementById('pythaB').value) || 0;
  const c = Math.sqrt(a * a + b * b);
  const rounded = Number.isInteger(c) ? c : c.toFixed(2);
  document.getElementById('pythaResult').textContent =
    `Hasil: c = √(${a}² + ${b}²) = √${a * a + b * b} = ${rounded} cm`;
}

// ==================== JAM RAWAN BAPER ====================
function updateJamRawanStatus() {
  const now = new Date();
  const hour = now.getHours();
  const day = now.getDay();
  const badge = document.getElementById('currentJamRawanBadge');
  if (!badge) return;

  if (hour >= 23 || hour < 1) {
    badge.textContent = 'Sekarang Jam Rawan Malam (23.00–01.00) — Hindari bahas hal berat!';
  } else if (hour === 15) {
    badge.textContent = 'Sekarang Jam Rawan 15.00 — Cek perut dulu sebelum diskusi!';
  } else if (day === 1 && hour < 11) {
    badge.textContent = 'Senin Pagi Mode — Pelan-pelan, jangan pancing drama!';
  } else {
    badge.textContent = `Jam ${String(hour).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} — Waktu relatif aman buat ngobrol santai`;
  }
}

// ==================== 2. TES RED FLAG (BANK 24 SOAL, ACAK 10 SOAL ANTI-SAMA) ====================
const questionBank = [
  {
    q: 'Dia balas chat kamu berapa lama?',
    options: [
      { text: 'A. Cepat / wajar sesuai aktivitas', pts: 0 },
      { text: 'B. Sering 1–2 jam, tapi kasih kabar kalau sibuk', pts: 3 },
      { text: 'C. Besoknya baru bales tanpa alasan jelas', pts: 7 },
      { text: 'D. Di-read doang / ngilang berhari-hari', pts: 10 },
    ],
  },
  {
    q: 'Kalau dia melakukan kesalahan, sikapnya gimana?',
    options: [
      { text: 'A. Mengakui, minta maaf, dan mau memperbaiki', pts: 0 },
      { text: 'B. Agak canggung tapi akhirnya mau dengerin', pts: 3 },
      { text: 'C. Malah ngambek atau menghindar', pts: 7 },
      { text: 'D. Memutarbalikkan fakta / nyalahin kamu', pts: 10 },
    ],
  },
  {
    q: 'Dia pernah ngilang tiba-tiba tanpa kabar nggak?',
    options: [
      { text: 'A. Nggak pernah', pts: 0 },
      { text: 'B. Pernah sekali karena urusan darurat', pts: 3 },
      { text: 'C. Lumayan sering', pts: 7 },
      { text: 'D. Sering banget, udah kayak hantu', pts: 10 },
    ],
  },
  {
    q: 'Gimana respon dia pas kamu cerita lagi capek atau sedih?',
    options: [
      { text: 'A. Ngedengerin & kasih dukungan tulus', pts: 0 },
      { text: 'B. Kadang bingung kasih saran, tapi tetap peduli', pts: 3 },
      { text: 'C. Sering bilang "kamu lebay / jangan baper"', pts: 8 },
      { text: 'D. Ngilang / bilang "terserah kamu aja"', pts: 10 },
    ],
  },
  {
    q: 'Soal batasan pertemanan & privasi, gimana dia?',
    options: [
      { text: 'A. Saling menghargai ruang & kepercayaan', pts: 0 },
      { text: 'B. Kadang cemburu wajar tapi bisa diajak ngomong', pts: 3 },
      { text: 'C. Suka ngatur-ngatur siapa temen kamu', pts: 8 },
      { text: 'D. Cemburuan ekstrem tapi dia bebas sendiri', pts: 10 },
    ],
  },
  {
    q: 'Konsistensi antara omongan dan tindakan dia?',
    options: [
      { text: 'A. Sejalan, janji ditepati', pts: 0 },
      { text: 'B. Kadang lupa hal kecil tapi tetap berusaha', pts: 3 },
      { text: 'C. Banyak janji manis yang sering molor', pts: 7 },
      { text: 'D. Omongannya sering berubah-ubah / nggak bisa dipegang', pts: 10 },
    ],
  },
  {
    q: 'Kalau kalian beda pendapat, cara diskusinya gimana?',
    options: [
      { text: 'A. Ngobrol kepala dingin cari jalan tengah', pts: 0 },
      { text: 'B. Sempat panas sebentar lalu baikan', pts: 3 },
      { text: 'C. Silent treatment (didiemin lama)', pts: 8 },
      { text: 'D. Merendahkan, membentak, atau mengancam', pts: 10 },
    ],
  },
  {
    q: 'Kejelasan status & komitmen kalian?',
    options: [
      { text: 'A. Jelas, saling menghargai & terbuka', pts: 0 },
      { text: 'B. Masih proses pendekatan yang sehat', pts: 2 },
      { text: 'C. Digantung tanpa kepastian meski udah lama', pts: 8 },
      { text: 'D. "Nggak mau komitmen tapi maunya bareng terus"', pts: 10 },
    ],
  },
  {
    q: 'Gimana perasaan kamu setelah berinteraksi sama dia?',
    options: [
      { text: 'A. Lebih tenang, dihargai, dan jadi versi diri yang sehat', pts: 0 },
      { text: 'B. Campur aduk wajar pas masa PDKT', pts: 3 },
      { text: 'C. Sering cemas & mikir keras', pts: 7 },
      { text: 'D. Sering merasa kecil, bersalah, atau terkuras energinya', pts: 10 },
    ],
  },
  {
    q: 'Bagaimana dia memperlakukan orang lain (pelayan, keluarga, dll)?',
    options: [
      { text: 'A. Sopan dan menghargai', pts: 0 },
      { text: 'B. Biasa aja, standar', pts: 2 },
      { text: 'C. Kurang sabar kalau lagi buru-buru', pts: 6 },
      { text: 'D. Kasar atau meremehkan orang lain', pts: 10 },
    ],
  },
  {
    q: 'Pas kamu lagi ada pencapaian atau kabar baik, gimana reaksinya?',
    options: [
      { text: 'A. Ikut senang & ngasih selamat dengan tulus', pts: 0 },
      { text: 'B. Ngucapin seadanya tapi tetap suportif', pts: 3 },
      { text: 'C. Sering mengalihkan topik ke dirinya sendiri', pts: 7 },
      { text: 'D. Meremehkan atau bikin kamu merasa nggak ada apa-apanya', pts: 10 },
    ],
  },
  {
    q: 'Gimana dia memperlakukan waktu & janji ketemuan kalian?',
    options: [
      { text: 'A. Datang tepat waktu / ngabarin jauh-jauh hari kalau telat', pts: 0 },
      { text: 'B. Kadang molor 15–30 menit tapi tetap minta maaf', pts: 3 },
      { text: 'C. Sering cancel mendadak tanpa alasan kuat', pts: 8 },
      { text: 'D. Bikin kamu nunggu lama tanpa kabar lalu nyalahin macet terus', pts: 10 },
    ],
  },
  {
    q: 'Kalau kamu bilang "aku nggak nyaman sama sikapmu tadi", dia gimana?',
    options: [
      { text: 'A. Mau dengerin & cari tahu bagian mana yang bikin nggak nyaman', pts: 0 },
      { text: 'B. Agak kaget awalnya, tapi tetap mau diskusi', pts: 3 },
      { text: 'C. Bilang "kamu aja yang terlalu sensitif"', pts: 8 },
      { text: 'D. Langsung defensif, marah balik, atau nuduh kamu cari masalah', pts: 10 },
    ],
  },
  {
    q: 'Pola inisiatif ngajak ngobrol atau ketemu sehari-hari gimana?',
    options: [
      { text: 'A. Dua arah, saling berusaha & saling nanya kabar', pts: 0 },
      { text: 'B. Kadang salah satu lebih aktif pas lagi sibuk', pts: 3 },
      { text: 'C. Lebih sering kamu yang mulai, dia ikut aja', pts: 7 },
      { text: 'D. Hampir selalu kamu yang ngejar, dia baru muncul pas butuh', pts: 10 },
    ],
  },
  {
    q: 'Gimana sikap dia soal mantan atau orang ketiga di sekitarnya?',
    options: [
      { text: 'A. Batasnya jelas, transparan, dan bikin kamu tenang', pts: 0 },
      { text: 'B. Masih temenan biasa yang wajar & terbuka', pts: 3 },
      { text: 'C. Sering membandingkan kamu sama mantan', pts: 8 },
      { text: 'D. Bikin kamu bingung karena masih sering kontak/ketemu diam-diam', pts: 10 },
    ],
  },
  {
    q: 'Pas lagi sama-sama sibuk (ujian, kerja, tugas), gimana komunikasi kalian?',
    options: [
      { text: 'A. Saling ngabarin singkat & tetap saling dukung', pts: 0 },
      { text: 'B. Agak jarang chat tapi tetap ada kabar sebelum tidur', pts: 3 },
      { text: 'C. Dia menghilang total dan baru muncul pas udah santai', pts: 7 },
      { text: 'D. Dia menuntut perhatian penuh tapi pas dia sibuk kamu dicuekin', pts: 10 },
    ],
  },
  {
    q: 'Bagaimana dia merespon "TIDAK" atau batasan pribadi dari kamu?',
    options: [
      { text: 'A. Langsung menghargai tanpa memaksa', pts: 0 },
      { text: 'B. Agak kecewa wajar, tapi tetap nerima', pts: 3 },
      { text: 'C. Membujuk terus sampai kamu ngalah', pts: 8 },
      { text: 'D. Ngambek berat atau bikin kamu merasa bersalah karena nolak', pts: 10 },
    ],
  },
  {
    q: 'Soal kebohongan kecil atau cerita yang nggak sinkron, gimana?',
    options: [
      { text: 'A. Jarang banget / selalu jujur apa adanya', pts: 0 },
      { text: 'B. Pernah salah ingat detail kecil, bukan bohong', pts: 2 },
      { text: 'C. Beberapa kali ketahuan beda cerita', pts: 7 },
      { text: 'D. Sering ngarang alasan & mengelak walau udah ada bukti', pts: 10 },
    ],
  },
  {
    q: 'Gimana cara dia bercanda ke kamu?',
    options: [
      { text: 'A. Lucu, hangat, dan bikin ikut ketawa', pts: 0 },
      { text: 'B. Kadang iseng ngeledek tapi masih batas aman', pts: 3 },
      { text: 'C. Sering nyindir kekurangan fisik/mental lalu bilang "becanda doang"', pts: 8 },
      { text: 'D. Menjatuhkan harga diri di depan orang lain atas nama candaan', pts: 10 },
    ],
  },
  {
    q: 'Saat kalian lagi ada rencana bareng, seberapa niat dia?',
    options: [
      { text: 'A. Ikut merencanakan & antusias bareng', pts: 0 },
      { text: 'B. Cukup kooperatif kalau diajak', pts: 3 },
      { text: 'C. Selalu "ntar aja liat nanti" sampai mepet', pts: 7 },
      { text: 'D. Nggak pernah mau usaha, tapi komplain kalau hasilnya nggak sesuai', pts: 10 },
    ],
  },
  {
    q: 'Kalau kamu lagi butuh bantuan nyata (bukan cuma kata-kata), gimana dia?',
    options: [
      { text: 'A. Berusaha bantu semampunya atau nemenin cari solusi', pts: 0 },
      { text: 'B. Kadang terbatas waktu/tenaga tapi peduli', pts: 3 },
      { text: 'C. Cuma ngasih nasihat klise tanpa empati', pts: 6 },
      { text: 'D. Menghilang pas dibutuhkan, baru muncul pas senang', pts: 10 },
    ],
  },
  {
    q: 'Gimana dia memperlakukan emosi marah atau kecewanya sendiri?',
    options: [
      { text: 'A. Diungkapkan dengan dewasa tanpa menyakiti', pts: 0 },
      { text: 'B. Kadang diam sebentar buat nenangin diri lalu ngobrol', pts: 3 },
      { text: 'C. Meledak-ledak atau banting barang/kasar', pts: 10 },
      { text: 'D. Menghukum kamu dengan dingin berhari-hari biar kamu nyerah', pts: 9 },
    ],
  },
  {
    q: 'Seberapa sering kamu merasa harus "jalan di atas kulit telur" (hati-hati banget)?',
    options: [
      { text: 'A. Nggak pernah, aku bisa jadi diri sendiri', pts: 0 },
      { text: 'B. Jarang, cuma pas topik sensitif tertentu', pts: 3 },
      { text: 'C. Lumayan sering karena takut dia tiba-tiba bete', pts: 7 },
      { text: 'D. Hampir tiap hari, salah ngomong dikit langsung runyam', pts: 10 },
    ],
  },
  {
    q: 'Kalau dilihat keseluruhan, apakah hubungan/interaksi ini bikin kamu bertumbuh?',
    options: [
      { text: 'A. Iya, aku merasa lebih dihargai & sehat secara emosional', pts: 0 },
      { text: 'B. Masih banyak belajar bareng ke arah positif', pts: 3 },
      { text: 'C. Lebih banyak capek mikirnya daripada senangnya', pts: 8 },
      { text: 'D. Nggak sehat, bikin harga diri turun & penuh drama', pts: 10 },
    ],
  },
];

const QUESTIONS_PER_SESSION = 10;
let activeQuestions = [];
let seenQuestionIndices = new Set();
const userQuizAnswers = {};

let lastQuizResult = {
  target: 'Gebetan / Pasangan',
  score: 0,
  label: 'BELUM DIUJI',
  statusText: 'Jawab kuis dulu',
  color: '#FF1E42',
};

function pickNextQuestionSet() {
  const allIndices = questionBank.map((_, i) => i);
  const unseen = allIndices.filter((i) => !seenQuestionIndices.has(i));
  if (unseen.length < QUESTIONS_PER_SESSION) {
    seenQuestionIndices.clear();
  }

  const poolUnseen = allIndices.filter((i) => !seenQuestionIndices.has(i));
  const poolSeen = allIndices.filter((i) => seenQuestionIndices.has(i));

  const shuffle = (arr) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const chosenIndices = [
    ...shuffle(poolUnseen).slice(0, QUESTIONS_PER_SESSION),
    ...shuffle(poolSeen),
  ].slice(0, QUESTIONS_PER_SESSION);

  chosenIndices.forEach((idx) => seenQuestionIndices.add(idx));
  activeQuestions = chosenIndices.map((idx) => questionBank[idx]);

  Object.keys(userQuizAnswers).forEach((k) => delete userQuizAnswers[k]);
}

function generateNewQuizSet(hideResult = true) {
  pickNextQuestionSet();
  if (hideResult) {
    document.getElementById('quizResultBox').classList.add('hidden');
  }
  renderQuiz();
}

function renderQuiz() {
  const container = document.getElementById('quizContainer');
  container.innerHTML = activeQuestions.map((item, idx) => `
    <div class="rounded-2xl border border-white/10 bg-[#141418] p-5">
      <div class="text-sm font-bold text-white sm:text-base">${idx + 1}. ${item.q}</div>
      <div class="mt-3 grid gap-2 sm:grid-cols-2">
        ${item.options.map((opt, oIdx) => {
          const selected = userQuizAnswers[idx] === opt.pts;
          return `
            <button type="button" onclick="selectQuizOption(${idx}, ${opt.pts}, ${oIdx})"
              class="flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition cursor-pointer ${
                selected
                  ? 'border-[#FF1E42] bg-[#FF1E42]/20 text-white'
                  : 'border-white/10 bg-[#0B0B0D] text-zinc-300 hover:border-white/25 hover:bg-white/5'
              }">
              <span>${opt.text}</span>
              ${selected ? '<span class="text-[#FF5C77]">✓</span>' : ''}
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `).join('') + `
    <div class="flex justify-end">
      <button type="button" onclick="generateNewQuizSet(true)"
        class="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-zinc-200 hover:bg-white/10 cursor-pointer">
        Ganti Paket 10 Soal Baru
      </button>
    </div>
  `;
  updateQuizProgress();
}

function selectQuizOption(qIdx, pts) {
  userQuizAnswers[qIdx] = pts;
  renderQuiz();
}

function updateQuizProgress() {
  const answeredCount = Object.keys(userQuizAnswers).length;
  document.getElementById('quizProgressText').textContent =
    `Terjawab: ${answeredCount} / ${activeQuestions.length} pertanyaan (Bank: ${questionBank.length} soal)`;
}

function resetQuiz() {
  generateNewQuizSet(true);
}

function calculateRedFlag() {
  const answeredCount = Object.keys(userQuizAnswers).length;
  if (answeredCount < activeQuestions.length) {
    alert(`Jawab semua ${activeQuestions.length} pertanyaan dulu ya! Baru terisi ${answeredCount}.`);
    return;
  }

  const totalPts = Object.values(userQuizAnswers).reduce((a, b) => a + b, 0);
  const percent = Math.round((totalPts / 100) * 100);
  const rawTarget = document.getElementById('targetNameInput').value.trim();
  const targetName = rawTarget || 'Dia';

  const resultBox = document.getElementById('quizResultBox');
  const badge = document.getElementById('quizBadge');
  const headline = document.getElementById('quizHeadline');
  const desc = document.getElementById('quizDescription');
  const actionTip = document.getElementById('quizActionTip');
  const kaburBtn = document.getElementById('tombolKaburBtn');

  resultBox.classList.remove('hidden');

  let statusText = '';
  let accentColor = '#FF1E42';

  if (percent >= 75) {
    badge.className = 'inline-block rounded-full bg-[#FF1E42]/20 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#FF6B84]';
    badge.textContent = `${percent}% RED FLAG — ALARM BAHAYA`;
    headline.textContent = `Hasil ${targetName}: ${percent}% RED FLAG! WASPADA TINGGI!`;
    desc.textContent = 'Pola komunikasi atau sikapnya banyak mengarah ke tanda tidak sehat, mengabaikan perasaan, atau minim komitmen.';
    actionTip.textContent = 'Lindungi batas dirimu, kurangi ekspektasi berlebihan, dan pertimbangkan mundur/menjaga jarak aman. Kalau butuh bantuan, klik Tombol Kabur.';
    kaburBtn.classList.remove('hidden');
    statusText = 'KABUR / JAGA JARAK AMAN';
    accentColor = '#FF1E42';
  } else if (percent >= 35) {
    badge.className = 'inline-block rounded-full bg-amber-400/20 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-300';
    badge.textContent = `${percent}% RED FLAG — PERLU DIOMONGIN`;
    headline.textContent = `Hasil ${targetName}: ${percent}% Red Flag, Masih Ada Peluang Perbaikan`;
    desc.textContent = 'Ada beberapa sinyal yang bikin kamu gampang kepikiran, tapi belum tentu niat jahat—bisa karena beda gaya komunikasi.';
    actionTip.textContent = 'Ajak ngobrol terbuka saat suasana tenang (bukan pas lagi emosi), sampaikan kebutuhanmu dengan jelas, dan lihat apakah ada perubahan nyata.';
    kaburBtn.classList.add('hidden');
    statusText = 'KOMUNIKASI TERBUKA & CEK FAKTA';
    accentColor = '#FBBF24';
  } else {
    badge.className = 'inline-block rounded-full bg-emerald-500/20 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-emerald-300';
    badge.textContent = `${100 - percent}% GREEN FLAG — SEHAT & MENENANGKAN`;
    headline.textContent = `Hasil ${targetName}: ${percent}% Red Flag — Dominan GREEN FLAG!`;
    desc.textContent = 'Pola interaksinya cenderung saling menghargai, jelas, dan bikin kamu merasa lebih tenang.';
    actionTip.textContent = 'Tetap rawat komunikasi dua arah, saling dukung pertumbuhan masing-masing, dan jangan lupa apresiasi hal-hal kecil yang dia usahakan.';
    kaburBtn.classList.add('hidden');
    statusText = 'GREEN FLAG — PERTAHANKAN SEHAT';
    accentColor = '#10B981';
  }

  lastQuizResult = {
    target: targetName,
    score: percent,
    label: percent >= 75 ? `${percent}% RED FLAG` : percent >= 35 ? `${percent}% WASPADA` : `${100 - percent}% GREEN FLAG`,
    statusText,
    color: accentColor,
  };

  drawResultCardCanvas();

  pickNextQuestionSet();
  renderQuiz();
  document.getElementById('quizProgressText').textContent =
    `Selesai! Paket 10 soal baru sudah disiapkan untuk tes berikutnya (Terjawab: 0 / ${activeQuestions.length})`;
}

function drawResultCardCanvas() {
  const canvas = document.getElementById('resultCardCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const { target, label, statusText, color } = lastQuizResult;

  ctx.fillStyle = '#0B0B0D';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = color;
  ctx.lineWidth = 8;
  ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 24px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('RED FLAG DETECTOR', canvas.width / 2, 95);

  ctx.fillStyle = '#A1A1AA';
  ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('HASIL ANALISA SINGKAT', canvas.width / 2, 135);

  ctx.fillStyle = '#141418';
  ctx.fillRect(60, 175, canvas.width - 120, 280);

  ctx.fillStyle = '#E4E4E7';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Target: ${target}`, canvas.width / 2, 230);

  ctx.fillStyle = color;
  ctx.font = 'bold 42px "Space Grotesk", sans-serif';
  ctx.fillText(label, canvas.width / 2, 305);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(statusText, canvas.width / 2, 385);

  ctx.fillStyle = '#71717A';
  ctx.font = '500 14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Cek dulu sebelum baper • #CekRedFlag', canvas.width / 2, 535);
  ctx.fillText('Catatan: Untuk hiburan & refleksi diri', canvas.width / 2, 565);
}

function downloadResultCardPNG() {
  drawResultCardCanvas();
  const canvas = document.getElementById('resultCardCanvas');
  const link = document.createElement('a');
  link.download = `kartu-redflag-${Date.now()}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
  document.getElementById('pngDownloadStatus').textContent = 'Kartu PNG berhasil diunduh! Siap di-share ke TikTok / Story.';
}

function saveCurrentCaseToJournal() {
  const note = `[Hasil Tes] Target: ${lastQuizResult.target} — ${lastQuizResult.label} (${lastQuizResult.statusText})`;
  addJournalEntryDirect('Bukti Kejadian', note);
  alert('Hasil tes tersimpan ke Jurnal Bukti!');
}

// ==================== 3. CEK CHAT & MODE PENENANG ====================
function handleChatImageUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    document.getElementById('chatPreviewImg').src = e.target.result;
    document.getElementById('chatPreviewWrapper').classList.remove('hidden');
  };
  reader.readAsDataURL(file);
}

function clearChatImage() {
  document.getElementById('chatImageInput').value = '';
  document.getElementById('chatPreviewWrapper').classList.add('hidden');
}

function loadSampleChat(type) {
  const ta = document.getElementById('chatTextInput');
  if (type === 'redflag') {
    ta.value = [
      'Aku (08.30): Pagi, semangat ya kuliah/kerjanya!',
      'Dia (23.40): hmm',
      'Aku (23.42): Kamu seharian kemana aja? Aku khawatir',
      'Dia (besoknya 15.20): terserah',
      'Dia (23.55): p, lagi gabut nih',
    ].join('\n');
  } else {
    ta.value = [
      'Dia (07.45): Pagi! Udah sarapan belum sebelum berangkat?',
      'Aku (08.05): Belum nih, baru mau bikin roti',
      'Dia (08.07): Semangat ya, nanti kabarin kalau udah sampe. Kabar kalau lagi agak sibuk juga gpp kok',
      'Aku (12.30): Udah sampe, makan siang apa?',
      'Dia (12.32): Aku lagi makan nasi goreng, kamu udah makan belum?',
    ].join('\n');
  }
}

function analyzeChatProof() {
  const consent = document.getElementById('chatConsentCheckbox').checked;
  if (!consent) {
    alert('Centang dulu pernyataan izin/privasi chat sebelum menganalisa.');
    return;
  }

  const rawText = document.getElementById('chatTextInput').value.trim();
  const hasImage = !document.getElementById('chatPreviewWrapper').classList.contains('hidden');
  if (!rawText && !hasImage) {
    alert('Tempel teks chat atau upload screenshot dulu ya.');
    return;
  }

  const lower = rawText.toLowerCase();
  const findings = [];
  let riskPoints = 0;

  if (/\b(hmm+|ok+|terserah|wkwk|yaudah)\b/.test(lower)) {
    riskPoints += 25;
    findings.push('Balasan singkat/dingin ("hmm / ok / terserah") terdeteksi — bisa tanda lagi malas ngetik atau kurang terbuka.');
  }
  if (/(23\.\d\d|00\.\d\d|jam 11|jam 12|malem|malam)/.test(lower) && /(gabut|bosen|p\b)/.test(lower)) {
    riskPoints += 25;
    findings.push('Muncul chat larut malam dengan nuansa "gabut" — cek apakah perhatiannya konsisten di jam biasa juga.');
  }
  if (/(besoknya|12 jam|seharian|di-?read|ngilang)/.test(lower)) {
    riskPoints += 25;
    findings.push('Pola jeda balasan cukup panjang — perlu dicek apakah murni sibuk atau memang kurang prioritas.');
  }
  if (/(udah makan|semangat|kabarin|gimana kabar|maaf|makasih)/.test(lower)) {
    riskPoints = Math.max(0, riskPoints - 20);
    findings.push('Ada kalimat perhatian/sapaan hangat seperti menanyakan kabar atau makan.');
  }

  if (findings.length === 0) {
    findings.push('Pola teks netral. Coba perhatikan apakah obrolan mengalir dua arah atau cuma satu pihak yang sering bertanya.');
  }

  const score = Math.min(95, Math.max(10, riskPoints || 30));
  const out = document.getElementById('chatAnalysisOutput');

  out.innerHTML = `
    <div class="flex items-center justify-between gap-2">
      <span class="text-xs font-bold uppercase tracking-wider text-[#FF6B84]">Hasil Analisa Pola Chat</span>
      <span class="rounded-full bg-white/10 px-3 py-1 text-xs font-extrabold text-white">Indikator: ${score}%</span>
    </div>
    <h3 class="mt-2 font-display text-xl font-bold text-white">
      ${score >= 65 ? 'Banyak Sinyal Perlu Diwaspadai' : score >= 35 ? 'Campuran — Cek Konteks Aslinya' : 'Cenderung Hangat & Responsif'}
    </h3>
    <ul class="mt-3 space-y-2 text-xs leading-relaxed text-zinc-200">
      ${findings.map((f) => `<li class="rounded-xl bg-[#0B0B0D] p-3">${f}</li>`).join('')}
    </ul>
    <div class="mt-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-200">
      <strong>Hasil Penenang:</strong> Screenshot/teks chat cuma menangkap potongan momen, bukan seluruh isi hati seseorang. Sebelum ambil kesimpulan besar, cek pola mingguan dan tanyakan langsung dengan santai.
    </div>
  `;
}

const calmMessages = [
  'Napas dulu: 1 balasan singkat bukan vonis akhir hubungan. Fokus ke hal yang bisa kamu kontrol hari ini.',
  'Ingat: otak kita sering mengisi kekosongan informasi dengan skenario terburuk. Cek fakta, bukan tebakan!',
  'Coba rehat 15 menit dari layar HP, minum air putih, dan kerjakan 1 hal kecil yang bikin kamu senang.',
  'Komunikasi jujur & tenang jauh lebih jelas daripada menebak-nebak sendirian di kepala.',
];
let calmIdx = 0;

function triggerCalmDown() {
  calmIdx = (calmIdx + 1) % calmMessages.length;
  document.getElementById('calmDownMessage').textContent = calmMessages[calmIdx];
}

// ==================== 4. TRANSLATE HATI & KAMUS "VERSI DIA" ====================
let translateMode = 'cowok';

const dictionaryData = {
  cowok: {
    chips: ['terserah', 'aku gapapa', 'oke', 'nanti aku kabarin', 'hm'],
    entries: {
      'terserah': {
        meaning: 'Bisa berarti dia udah punya opsi di kepala tapi nggak mau maksa, atau beneran pasrah biar kamu nyaman.',
        better: 'Cara ngobrol enak: tawarkan 2 pilihan konkret, misalnya "Mau makan ayam geprek atau bakso?"',
      },
      'aku gapapa': {
        meaning: 'Sering kali ada hal yang bikin kepikiran, tapi dia masih nyusun kata atau belum siap cerita.',
        better: 'Cara ngobrol enak: "Oke, aku ngerti kalau belum siap cerita. Aku ada di sini kalau kamu butuh."',
      },
      'oke': {
        meaning: 'Bisa sekadar konfirmasi singkat, atau tanda lagi malas debat/bete ringan.',
        better: 'Cara ngobrol enak: cek nada obrolannya; kalau terasa kaku, beri jeda sebentar.',
      },
      'nanti aku kabarin': {
        meaning: 'Sering kali murni lupa karena ketumpuk aktivitas—bukan berarti sengaja ngilang.',
        better: 'Cara ngobrol enak: sepakati jam jelas atau ingetin santai beberapa jam kemudian.',
      },
      'hm': {
        meaning: 'Respon kilat saat lagi fokus aktivitas/game/kerja atau lagi kehabisan kata.',
        better: 'Cara ngobrol enak: kirim pertanyaan terbuka yang mudah dijawab atau tunggu waktu santainya.',
      },
    },
  },
  cewek: {
    chips: ['terserah', 'aku gapapa', 'oke', 'aku bisa sendiri', 'kamu sibuk ya?'],
    entries: {
      'terserah': {
        meaning: 'Kadang udah ada bayangan tertentu tapi pengen dilihat seberapa jauh kamu memperhatikannya.',
        better: 'Cara ngobrol enak: tebak dengan hangat sambil bilang, "Kalau kurang pas, bilang aja ya!"',
      },
      'aku gapapa': {
        meaning: 'Sering kali justru lagi butuh kepekaan dan ruang aman buat didengerin tanpa dihakimi.',
        better: 'Cara ngobrol enak: "Aku ngerasa kamu lagi ada yang diganjel. Mau cerita pelan-pelan?"',
      },
      'oke': {
        meaning: 'Bisa berarti setuju, atau lagi nahan rasa kecewa/ngambek tipis.',
        better: 'Cara ngobrol enak: pastikan dengan lembut apakah ada hal yang bikin dia nggak nyaman.',
      },
      'aku bisa sendiri': {
        meaning: 'Kadang bilang begitu karena nggak mau ngerepotin, padahal ditemenin/didukung itu melegakan.',
        better: 'Cara ngobrol enak: "Boleh kok mandiri, tapi kalau butuh bantuan atau ditemenin, kabarin aku ya."',
      },
      'kamu sibuk ya?': {
        meaning: 'Sering kali kode kangen atau pengen diperhatiin.',
        better: 'Cara ngobrol enak: jawab jujur kesibukanmu lalu kasih kepastian kapan bisa ngobrol lebih lama.',
      },
    },
  },
};

function getCustomVersiDia() {
  try {
    return JSON.parse(localStorage.getItem('versiDiaDict') || '[]');
  } catch {
    return [];
  }
}

function saveCustomVersiDia(list) {
  localStorage.setItem('versiDiaDict', JSON.stringify(list));
}

function setTranslateMode(mode) {
  translateMode = mode;
  document.getElementById('modeCowokBtn').className =
    mode === 'cowok'
      ? 'rounded-xl bg-[#FF1E42] px-4 py-2 text-xs font-extrabold text-white cursor-pointer'
      : 'rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-extrabold text-zinc-300 hover:bg-white/10 cursor-pointer';
  document.getElementById('modeCewekBtn').className =
    mode === 'cewek'
      ? 'rounded-xl bg-[#FF4D8D] px-4 py-2 text-xs font-extrabold text-black cursor-pointer'
      : 'rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-extrabold text-zinc-300 hover:bg-white/10 cursor-pointer';
  document.getElementById('modeVersiDiaBtn').className =
    mode === 'versidia'
      ? 'rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-black cursor-pointer'
      : 'rounded-xl border border-[#FF4D8D]/40 bg-[#FF4D8D]/10 px-4 py-2 text-xs font-extrabold text-[#FF85B3] hover:bg-[#FF4D8D]/20 cursor-pointer';

  renderQuickChips();
  liveTranslate();
}

function renderQuickChips() {
  const chipsBox = document.getElementById('quickPhraseChips');
  if (translateMode === 'versidia') {
    const custom = getCustomVersiDia();
    if (custom.length === 0) {
      chipsBox.innerHTML = '<span class="text-[11px] text-zinc-400">Belum ada kamus "Versi Dia". Tambahkan di bawah!</span>';
      return;
    }
    chipsBox.innerHTML = custom.map((item) => `
      <button type="button" onclick="pickChip('${escapeHtml(item.phrase)}')"
        class="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold text-amber-200 hover:bg-amber-400/20 cursor-pointer">
        ${escapeHtml(item.phrase)}
      </button>
    `).join('');
    return;
  }

  const chips = dictionaryData[translateMode].chips;
  chipsBox.innerHTML = chips.map((c) => `
    <button type="button" onclick="pickChip('${c}')"
      class="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-zinc-200 hover:bg-white/15 cursor-pointer">
      ${c}
    </button>
  `).join('');
}

function pickChip(phrase) {
  document.getElementById('translateInput').value = phrase;
  liveTranslate();
}

function liveTranslate() {
  const q = document.getElementById('translateInput').value.trim().toLowerCase();
  const meaningEl = document.getElementById('translatedMeaning');
  const betterEl = document.getElementById('translatedBetterWay');

  if (translateMode === 'versidia') {
    const custom = getCustomVersiDia();
    const found = custom.find((item) => item.phrase.toLowerCase().includes(q) || q.includes(item.phrase.toLowerCase()));
    if (found && q) {
      meaningEl.textContent = `Versi Dia ("${found.phrase}"): ${found.meaning}`;
      betterEl.textContent = 'Catatan pribadimu — tetap konfirmasi langsung kalau ragu ya!';
    } else if (custom.length > 0 && !q) {
      meaningEl.textContent = `Versi Dia ("${custom[0].phrase}"): ${custom[0].meaning}`;
      betterEl.textContent = 'Klik chip di atas atau ketik frasa yang kamu simpan.';
    } else {
      meaningEl.textContent = 'Belum ada kecocokan di kamus "Versi Dia".';
      betterEl.textContent = 'Tambahkan frasa khusus pasanganmu di form "Simpan Kamus Khusus Versi Dia".';
    }
    return;
  }

  const entries = dictionaryData[translateMode].entries;
  if (!q) {
    const firstKey = dictionaryData[translateMode].chips[0];
    meaningEl.textContent = `"${firstKey}" → ${entries[firstKey].meaning}`;
    betterEl.textContent = entries[firstKey].better;
    return;
  }

  const matchedKey = Object.keys(entries).find((k) => q.includes(k) || k.includes(q));
  if (matchedKey) {
    meaningEl.textContent = `"${matchedKey}" → ${entries[matchedKey].meaning}`;
    betterEl.textContent = entries[matchedKey].better;
  } else {
    meaningEl.textContent = `Kalimat "${document.getElementById('translateInput').value.trim()}" belum ada di kamus singkat.`;
    betterEl.textContent = 'Tips paling ampuh: tanya dengan rasa ingin tahu yang tulus tanpa menuduh.';
  }
}

function addCustomVersiDia() {
  const phrase = document.getElementById('customPhraseInput').value.trim();
  const meaning = document.getElementById('customMeaningInput').value.trim();
  if (!phrase || !meaning) {
    alert('Isi kalimat dan artinya dulu ya.');
    return;
  }
  const list = getCustomVersiDia();
  list.unshift({ phrase, meaning });
  saveCustomVersiDia(list);
  document.getElementById('customPhraseInput').value = '';
  document.getElementById('customMeaningInput').value = '';
  setTranslateMode('versidia');
  document.getElementById('translateInput').value = phrase;
  liveTranslate();
}

// ==================== 5. KALKULATOR BUCIN, RAMALAN JODOH & CEK MANTAN ====================
function calcBucin() {
  const me = document.getElementById('bucinMyName').value.trim() || 'Kamu';
  const them = document.getElementById('bucinCrushName').value.trim() || 'Dia';
  const firstMe = Math.max(0, parseInt(document.getElementById('bucinFirstChatMe').value, 10) || 0);
  const firstThem = Math.max(0, parseInt(document.getElementById('bucinFirstChatThem').value, 10) || 0);

  const total = firstMe + firstThem;
  const ratioMe = total > 0 ? Math.round((firstMe / total) * 100) : 50;
  const bucinScore = Math.min(99, Math.max(18, Math.round(ratioMe * 0.85 + 12)));

  let level = 'Santai Terkendali';
  if (bucinScore >= 80) level = 'MODE BUCIN MAKSIMAL';
  else if (bucinScore >= 55) level = 'Bucin Manja';

  document.getElementById('bucinResult').innerHTML = `
    <div class="font-bold text-white">Kadar Bucin ${escapeHtml(me)}: ${bucinScore}% (${level})</div>
    <p class="mt-1">Inisiatif chat: <strong>${escapeHtml(me)} ${firstMe}x</strong> vs <strong>${escapeHtml(them)} ${firstThem}x</strong> (${ratioMe}% dari kamu).</p>
    <p class="mt-1 text-emerald-300">Saran: Coba beri ruang seimbang biar energi dan perhatian mengalir dua arah.</p>
  `;
}

function calcJodoh() {
  const n1 = document.getElementById('jodohName1').value.trim() || 'Pemain A';
  const n2 = document.getElementById('jodohName2').value.trim() || 'Pemain B';
  const combined = (n1 + n2).toLowerCase();
  let sum = 0;
  for (let i = 0; i < combined.length; i++) sum += combined.charCodeAt(i);

  const percent = 55 + (sum % 44);
  const vibes = [
    'Sama-sama doyan jajan & diskusi random sampai lupa waktu.',
    'Satu mikir cepat, satu lagi penyeimbang yang bikin suasana adem.',
    'Kuncinya ada di humor receh dan nggak gengsi minta maaf duluan.',
  ];
  const vibe = vibes[sum % vibes.length];

  document.getElementById('jodohResult').innerHTML = `
    <div class="font-bold text-[#FF85B3]">${escapeHtml(n1)} + ${escapeHtml(n2)} = ${percent}% Cocok (Versi Seru-Seruan)</div>
    <p class="mt-1">${vibe}</p>
    <p class="mt-1 text-[11px] text-zinc-400">Hanya hiburan — hubungan nyata tetap butuh usaha &amp; komitmen bersama.</p>
  `;
}

function checkExStatus() {
  const name = document.getElementById('exNameInput').value.trim() || 'Mantan';
  const zodiac = document.getElementById('exZodiacSelect').value;
  const lines = [
    `${escapeHtml(name)} (${zodiac}) lagi sibuk ngurus rutinitasnya sendiri — saatnya kamu fokus upgrade diri!`,
    `Radar iseng ${zodiac}: kadang baru sadar hal berharga setelah lewat, tapi kamu berhak melangkah lebih cerah.`,
    `Mode ${zodiac} aktif: nggak perlu dicek lagi, chapter lama udah selesai dan halaman baru siap ditulis.`,
  ];
  const pick = lines[(name.length + zodiac.length) % lines.length];
  document.getElementById('exResult').innerHTML = `<p>${pick}</p><p class="mt-1 text-[11px] text-zinc-400">Cuma hiburan iseng ya!</p>`;
}

// ==================== 6. MINI GAMES ====================
let gameInterval = null;
let playerX = 275;
let gameScore = 0;
let gameHits = 0;
let gameActive = false;
let fallingItems = [];

function startDodgeGame() {
  const canvas = document.getElementById('dodgeGameCanvas');
  playerX = canvas.width / 2 - 25;
  gameScore = 0;
  gameHits = 0;
  fallingItems = [];
  gameActive = true;

  document.getElementById('gameScore').textContent = '0';
  document.getElementById('gameHits').textContent = '0';
  document.getElementById('gameStatusText').textContent = 'Game dimulai! Hindari RED (merah) dan ambil GREEN (hijau)!';

  if (gameInterval) clearInterval(gameInterval);
  gameInterval = setInterval(updateDodgeGame, 30);
}

function movePlayer(dir) {
  const canvas = document.getElementById('dodgeGameCanvas');
  playerX = Math.max(10, Math.min(canvas.width - 60, playerX + dir * 32));
}

window.addEventListener('keydown', (e) => {
  if (!gameActive || currentPageId !== 'mini-games') return;
  if (e.key === 'ArrowLeft') movePlayer(-1);
  if (e.key === 'ArrowRight') movePlayer(1);
});

function updateDodgeGame() {
  const canvas = document.getElementById('dodgeGameCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  if (Math.random() < 0.065) {
    fallingItems.push({
      x: 34 + Math.random() * (canvas.width - 68),
      y: -20,
      speed: 2.6 + Math.random() * 2.2 + Math.min(3, gameScore / 60),
      type: Math.random() < 0.72 ? 'red' : 'green',
    });
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(playerX, canvas.height - 42, 50, 26, 8);
  ctx.fill();
  ctx.fillStyle = '#0B0B0D';
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('KAMU', playerX + 25, canvas.height - 25);

  const remaining = [];
  for (const item of fallingItems) {
    item.y += item.speed;

    ctx.fillStyle = item.type === 'red' ? '#FF1E42' : '#10B981';
    ctx.beginPath();
    ctx.roundRect(item.x - 24, item.y - 14, 48, 22, 6);
    ctx.fill();
    ctx.fillStyle = item.type === 'red' ? '#FFFFFF' : '#0B0B0D';
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.type === 'red' ? 'RED' : 'GREEN', item.x, item.y + 1);

    const hitPlayer =
      item.y >= canvas.height - 52 &&
      item.y <= canvas.height - 15 &&
      item.x >= playerX - 18 &&
      item.x <= playerX + 68;

    if (hitPlayer) {
      if (item.type === 'red') {
        gameHits += 1;
        document.getElementById('gameHits').textContent = String(gameHits);
        document.getElementById('gameStatusText').textContent = `Kena Red Flag ke-${gameHits}/3!`;
        if (gameHits >= 3) {
          gameActive = false;
          clearInterval(gameInterval);
          document.getElementById('gameStatusText').textContent =
            `YAH, KAMU KENA RED FLAG 3x! Skor akhir: ${gameScore}. Besok-besok cek sikap & batas sehatnya ya!`;
        }
      } else {
        gameScore += 10;
        document.getElementById('gameScore').textContent = String(gameScore);
      }
    } else if (item.y < canvas.height + 30) {
      remaining.push(item);
    }
  }
  fallingItems = remaining;
}

const swipeCards = [
  { text: 'Dia ingat tanggal penting & menghargai batas waktu istirahatmu', answer: 'green', why: 'Green Flag — perhatian & saling menghargai.' },
  { text: 'Dia marah besar & nyalahin kamu kalau jalan sama teman', answer: 'red', why: 'Red Flag — mengontrol ruang pertemanan secara berlebihan.' },
  { text: 'Pas salah, dia mau dengerin tanpa memutarbalikkan fakta', answer: 'green', why: 'Green Flag — komunikasi dewasa & bertanggung jawab.' },
  { text: 'Sering ngilang berhari-hari lalu balik seolah nggak pernah terjadi apa-apa', answer: 'red', why: 'Red Flag — pola menghilang tanpa kejelasan.' },
  { text: 'Nanya kabar dengan tulus & tetap menghargai kalau kamu lagi sibuk', answer: 'green', why: 'Green Flag — peduli sekaligus memberi ruang.' },
  { text: 'Selalu bikin kamu merasa bersalah padahal dia yang bikin janji molor', answer: 'red', why: 'Red Flag — nggak mau ambil tanggung jawab atas sikapnya.' },
];
let swipeIndex = 0;

function renderSwipeCard() {
  const card = swipeCards[swipeIndex];
  document.getElementById('swipeCounter').textContent = `Kartu ${swipeIndex + 1} / ${swipeCards.length}`;
  document.getElementById('swipeCardText').textContent = `"${card.text}"`;
}

function answerSwipeCard(choice) {
  const card = swipeCards[swipeIndex];
  const fb = document.getElementById('swipeFeedback');
  if (choice === card.answer) {
    fb.className = 'mt-3 min-h-[36px] text-center text-xs font-bold text-emerald-300';
    fb.textContent = `Tepat! ${card.why}`;
  } else {
    fb.className = 'mt-3 min-h-[36px] text-center text-xs font-bold text-[#FF6B84]';
    fb.textContent = `Kurang pas. ${card.why}`;
  }
  swipeIndex = (swipeIndex + 1) % swipeCards.length;
  renderSwipeCard();
}

// ==================== 7. CURHAT VOTING + JURNAL PRIBADI ====================
const blockedWords = ['anjing', 'babi', 'bangsat', 'kontol', 'memek', 'tolol', 'goblok', 'bajingan'];

let confessions = [
  {
    id: 1,
    text: 'Ngilang 3 hari pas lagi bahas kepastian, terus balik bilang "maaf HP aku lagi error". Menurut kalian gimana?',
    agree: 18,
    cap: 142,
  },
  {
    id: 2,
    text: 'Dia selalu ngingetin aku minum & makan pas lagi lembur, walau chat-nya singkat. Itu termasuk green flag nggak?',
    agree: 96,
    cap: 11,
  },
];

function postConfession() {
  const input = document.getElementById('confessionInput');
  const alertEl = document.getElementById('confessionAlert');
  const text = input.value.trim();

  if (text.length < 10) {
    alertEl.textContent = 'Tulis curhatan minimal 10 karakter ya.';
    return;
  }

  const lower = text.toLowerCase();
  if (blockedWords.some((w) => lower.includes(w))) {
    alertEl.textContent = 'Terblokir otomatis: dilarang memakai kata kasar atau menyerang orang lain.';
    return;
  }

  alertEl.textContent = '';
  confessions.unshift({
    id: Date.now(),
    text,
    agree: 1,
    cap: 0,
  });
  input.value = '';
  renderConfessions();
}

function voteConfession(id, type) {
  const item = confessions.find((c) => c.id === id);
  if (!item) return;
  if (type === 'agree') item.agree += 1;
  else item.cap += 1;
  renderConfessions();
}

function renderConfessions() {
  const list = document.getElementById('confessionList');
  list.innerHTML = confessions.map((c) => `
    <div class="rounded-2xl border border-white/10 bg-[#141418] p-4">
      <p class="text-sm leading-relaxed text-zinc-200">"${escapeHtml(c.text)}"</p>
      <div class="mt-3 flex flex-wrap gap-2 text-xs font-bold">
        <button type="button" onclick="voteConfession(${c.id}, 'agree')" class="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-emerald-300 hover:bg-emerald-500/20 cursor-pointer">
          Masuk Akal (${c.agree})
        </button>
        <button type="button" onclick="voteConfession(${c.id}, 'cap')" class="rounded-xl border border-[#FF1E42]/30 bg-[#FF1E42]/10 px-3 py-1.5 text-[#FF6B84] hover:bg-[#FF1E42]/20 cursor-pointer">
          Agak Janggal (${c.cap})
        </button>
      </div>
    </div>
  `).join('');
}

function getJournalEntries() {
  try {
    return JSON.parse(localStorage.getItem('personalJournalEntries') || '[]');
  } catch {
    return [];
  }
}

function saveJournalEntries(entries) {
  localStorage.setItem('personalJournalEntries', JSON.stringify(entries));
}

function addJournalEntry() {
  const type = document.getElementById('journalTypeSelect').value;
  const date = document.getElementById('journalDateInput').value || new Date().toISOString().slice(0, 10);
  const note = document.getElementById('journalNoteInput').value.trim();
  if (!note) {
    alert('Tulis catatan dulu sebelum menyimpan.');
    return;
  }
  addJournalEntryDirect(type, note, date);
  document.getElementById('journalNoteInput').value = '';
}

function addJournalEntryDirect(type, note, date = new Date().toISOString().slice(0, 10)) {
  const entries = getJournalEntries();
  entries.unshift({ id: Date.now(), type, date, note });
  saveJournalEntries(entries);
  renderJournal();
}

function deleteJournalEntry(id) {
  const filtered = getJournalEntries().filter((e) => e.id !== id);
  saveJournalEntries(filtered);
  renderJournal();
}

function renderJournal() {
  const list = document.getElementById('journalList');
  const entries = getJournalEntries();
  if (entries.length === 0) {
    list.innerHTML = '<div class="rounded-2xl border border-white/10 bg-[#141418] p-4 text-xs text-zinc-400">Belum ada catatan tersimpan di perangkat ini.</div>';
    return;
  }
  list.innerHTML = entries.map((e) => `
    <div class="rounded-2xl border border-white/10 bg-[#141418] p-4 text-xs">
      <div class="flex items-center justify-between gap-2">
        <span class="font-bold text-sky-300">${escapeHtml(e.type)} • ${escapeHtml(e.date)}</span>
        <button type="button" onclick="deleteJournalEntry(${e.id})" class="text-zinc-400 hover:text-[#FF5C77] cursor-pointer">Hapus</button>
      </div>
      <p class="mt-2 leading-relaxed text-zinc-200">${escapeHtml(e.note)}</p>
    </div>
  `).join('');
}

// ==================== 8. RODA NASIB & TEMPLATE CHAT ====================
const peaceWheelItems = [
  'Sepakati jeda tenang 15 menit, lalu bahas intinya tanpa saling menyela.',
  'Makan bareng atau nyemil dulu sebelum lanjut ngobrol biar kepala nggak tegang.',
  'Masing-masing sebut 1 hal yang masih dihargai dari satu sama lain.',
  'Tunda bahas masalah sampai besok kalau salah satu masih capek/mengantuk.',
];

function spinPeaceWheel() {
  const pick = peaceWheelItems[Math.floor(Math.random() * peaceWheelItems.length)];
  document.getElementById('wheelOutcome').textContent = pick;
}

const chatTemplates = {
  kalem: '"Maaf ya, setelah dipikirkan pelan-pelan, aku merasa arah dan kebutuhan kita sudah berbeda. Terima kasih buat waktu dan ceritanya selama ini."',
  tegas: '"Aku sudah mencoba terbuka soal perasaanku, tapi hubungan ini kurang sehat buatku. Aku memilih mundur dan mendoakan yang terbaik buat kamu."',
  kangen: '"Hai, aku lagi kepikiran kamu nih. Lagi santai nggak? Cerita dong hari kamu gimana."',
  maaf: '"Aku minta maaf soal sikapku kemarin. Aku sadar itu kurang tepat dan bikin kamu nggak nyaman. Boleh aku dengerin sudut pandangmu?"',
};

function selectTemplate(key) {
  document.getElementById('templateBox').textContent = chatTemplates[key];
  document.getElementById('copyFeedback').textContent = '';
}

function copyTemplateText() {
  const text = document.getElementById('templateBox').textContent.trim();
  navigator.clipboard?.writeText(text);
  document.getElementById('copyFeedback').textContent = 'Template berhasil disalin ke clipboard!';
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

// ==================== INISIALISASI ====================
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('journalDateInput').value = new Date().toISOString().slice(0, 10);
  switchPage('beranda');
  updateJamRawanStatus();
  generateNewQuizSet(true);
  drawResultCardCanvas();
  renderQuickChips();
  liveTranslate();
  renderSwipeCard();
  renderConfessions();
  renderJournal();
});