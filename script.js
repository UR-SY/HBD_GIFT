/**
 * ==========================================
 * KONFIGURASI UTAMA
 * Silakan ubah variabel di bawah ini
 * ==========================================
 */
const CONFIG = {
  nama: "Kakak", // Ganti dengan nama yang dituju
  umur: 29, // Umur ulang tahun
  pesanTambahan: "udh 29 aja nih..", // Pesan custom di akhir
  warnaTema: {
    // Palet warna neon (sesuai CSS)
    neonBlue: "#58a6ff",
    neonPurple: "#bc8cff",
    neonGreen: "#3fb950",
    neonPink: "#ff7b72",
  },
};

/**
 * ==========================================
 * KUMPULAN PESAN (SCENE 6)
 * ==========================================
 */
const messages = [
  "Best buy terus ya ",
  "sering-sering ngegendongnyaa",
  "Hope you always happy and healthy kakak",
  CONFIG.pesanTambahan,
];

/**
 * Utility: Membuat jeda waktu (delay)
 * @param {number} ms - Waktu delay dalam milidetik
 */
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Utility: Efek Mengetik (Typing Effect)
 * @param {string} elementId - ID elemen HTML target
 * @param {string} text - Teks yang akan diketik
 * @param {number} speed - Kecepatan ketik (ms)
 */
async function typeText(elementId, text, speed = 60) {
  const el = document.getElementById(elementId);
  el.innerHTML = "";
  for (let i = 0; i < text.length; i++) {
    el.innerHTML += text.charAt(i);
    await sleep(speed);
  }
}

// Daftar semua Scene untuk mempermudah pengaturan
const scenes = {
  1: document.getElementById("scene1"),
  2: document.getElementById("scene2"),
  4: document.getElementById("scene4"),
  5: document.getElementById("scene5"),
  6: document.getElementById("scene6"),
  7: document.getElementById("scene7"),
};

/**
 * Menyembunyikan semua scene
 */
function hideAllScenes() {
  Object.values(scenes).forEach((s) => {
    if (s) s.classList.remove("active");
  });
}

/**
 * Menampilkan scene tertentu
 * @param {number} sceneNumber
 */
function showScene(sceneNumber) {
  if (scenes[sceneNumber]) {
    scenes[sceneNumber].classList.add("active");
  }
}

/**
 * ==========================================
 * URUTAN ANIMASI UTAMA
 * ==========================================
 */
async function runAnimation() {
  // SCENE 1: Layar Loading
  showScene(1);
  await typeText("loading-text", "Initializing Birthday Surprise...", 50);

  // Animasi Progress Bar 0-100%
  const progressBar = document.getElementById("progress-bar");
  for (let i = 0; i <= 100; i += 2) {
    progressBar.style.width = i + "%";
    await sleep(30); // Kecepatan loading
  }
  await sleep(800);
  hideAllScenes();

  // SCENE 2: Teks Mengetik (Intro)
  showScene(2);
  await sleep(500);
  await typeText("intro-text", `Olaa ${CONFIG.nama}...`, 100);
  await sleep(1000);
  // Hapus teks sebelumnya dan ketik yang baru
  document.getElementById("intro-text").innerHTML = "";
  await typeText("intro-text", "Ada yang spesial buat lo nih", 70);
  await sleep(1500);
  hideAllScenes();

  // SCENE 3: Mulai Musik & Efek Background (Partikel + Balon)
  startBalloonsAndParticles();

  // Putar musik (terkadang browser memblokir auto-play tanpa interaksi, ini normal)
  const audio = document.getElementById("bg-music");
  audio.volume = 0.4; // Volume awal rendah
  audio
    .play()
    .catch((e) =>
      console.log("Auto-play musik diblokir browser sampai user interaksi."),
    );

  // SCENE 4: Kue Ulang Tahun Muncul
  showScene(4);
  await sleep(3500); // Kue tampil selama 3.5 detik
  hideAllScenes();

  // SCENE 5: Teks Utama "HAPPY BIRTHDAY"
  document.getElementById("age-display").innerText = CONFIG.umur;
  showScene(5);
  createConfetti(); // Ledakan confetti
  await sleep(4500); // Teks tampil selama 4.5 detik
  hideAllScenes();

  // SCENE 6: Pesan Personal Bergantian
  showScene(6);
  const msgBox = document.getElementById("message-box");
  for (let msg of messages) {
    msgBox.innerHTML = "";
    await typeText("message-box", msg, 70);
    await sleep(2500); // Jeda sebelum teks pesan berikutnya
  }
  hideAllScenes();

  // SCENE 7: Tombol Interaksi & Galeri
  showScene(7);
}

/**
 * ==========================================
 * FUNGSI EFEK VISUAL
 * ==========================================
 */

/** Membuat Balon dan Partikel melayang di background */
function startBalloonsAndParticles() {
  const bgLayer = document.getElementById("bg-layer");
  bgLayer.classList.add("active");

  // 1. Generate Partikel (Bintang kecil)
  for (let i = 0; i < 40; i++) {
    let p = document.createElement("div");
    p.className = "particle";
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = Math.random() * 5 + 3 + "s";
    p.style.opacity = Math.random();
    bgLayer.appendChild(p);
  }

  // 2. Generate Balon terus menerus
  const colors = [
    CONFIG.warnaTema.neonBlue,
    CONFIG.warnaTema.neonPurple,
    CONFIG.warnaTema.neonGreen,
    CONFIG.warnaTema.neonPink,
  ];
  setInterval(() => {
    let b = document.createElement("div");
    b.className = "balloon";
    b.style.left = Math.random() * 100 + "vw";

    // Atur warna balon via CSS Variable inline
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    b.style.setProperty("--balloon-color", randomColor);

    bgLayer.appendChild(b);

    // Bersihkan balon setelah animasi selesai keluar layar (8 detik)
    setTimeout(() => b.remove(), 8000);
  }, 1000); // Setiap 1 detik muncul 1 balon
}

/** Membuat ledakan Confetti */
function createConfetti() {
  const scene5 = document.getElementById("scene5");
  const colors = [
    CONFIG.warnaTema.neonBlue,
    CONFIG.warnaTema.neonPurple,
    CONFIG.warnaTema.neonGreen,
    CONFIG.warnaTema.neonPink,
  ];

  for (let i = 0; i < 80; i++) {
    let c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";

    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    c.style.setProperty("--confetti-color", randomColor);

    c.style.animationDuration = Math.random() * 2 + 1.5 + "s";
    c.style.animationDelay = Math.random() * 0.5 + "s";

    scene5.appendChild(c);

    // Hapus elemen setelah jatuh
    setTimeout(() => c.remove(), 4000);
  }
}

/** Membuat Hati berterbangan dari bawah ke atas */
function createHearts() {
  const scene7 = document.getElementById("scene7");
  for (let i = 0; i < 15; i++) {
    let h = document.createElement("div");
    h.className = "heart";
    h.innerHTML = "❤️";
    h.style.left = Math.random() * 100 + "vw";
    h.style.animationDuration = Math.random() * 3 + 2 + "s";
    scene7.appendChild(h);

    // Hapus elemen hati setelah hilang
    setTimeout(() => h.remove(), 5000);
  }
}

/**
 * ==========================================
 * EVENT LISTENER
 * ==========================================
 */

// Aksi ketika tombol akhir ditekan
document.getElementById("action-btn").addEventListener("click", () => {
  // 1. Sembunyikan tombol
  document.getElementById("action-btn").style.display = "none";

  // 2. Tampilkan area galeri
  const gallery = document.getElementById("gallery");
  gallery.style.display = "flex";
  gallery.style.animation = "zoomInBounce 1s ease-out forwards";

  // 3. Efek Hati Berterbangan
  createHearts();
  setInterval(createHearts, 2500); // Terus munculkan hati

  // 4. Maksimalkan volume musik
  const audio = document.getElementById("bg-music");
  audio.volume = 1.0;

  // Paksa mainkan musik jika sebelumnya diblokir browser saat awal
  audio.play().catch((e) => console.log("Audio play error", e));
});

// Jalankan animasi secara otomatis saat halaman web sepenuhnya dimuat
window.onload = runAnimation;
