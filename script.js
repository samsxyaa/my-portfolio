document.addEventListener("DOMContentLoaded", () => {
  // --- Fungsionalitas Login ---
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = loginForm.username.value;
      const password = loginForm.password.value;

      // Simulasikan login sederhana.
      // Di produksi, ini akan melibatkan AJAX ke server untuk otentikasi.
      if (username === "admin" && password === "12345") {
        alert("Login Berhasil! Mengalihkan ke Portfolio...");
        localStorage.setItem("isLoggedIn", "true"); // Tandai user sudah login
        window.location.href = "portfolio.html"; // Alihkan ke halaman portofolio
      } else {
        alert("Username atau Password salah. Coba: admin / 12345");
        localStorage.setItem("isLoggedIn", "false");
      }
    });
  }

  // --- Proteksi Halaman Portofolio (Opsional tapi Direkomendasikan) ---
  // Pastikan ini hanya berjalan di halaman portfolio.html
  if (window.location.pathname.includes("portfolio.html")) {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn !== "true") {
      alert("Anda harus login untuk mengakses halaman ini.");
      window.location.href = "index.html"; // Kembali ke halaman login
    }

    // Fungsionalitas Logout
    const logoutBtn = document.querySelector(".btn-logout");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", (e) => {
        e.preventDefault();
        localStorage.removeItem("isLoggedIn"); // Hapus status login
        alert("Anda telah logout.");
        window.location.href = "index.html"; // Kembali ke halaman login
      });
    }
  }

  // --- Fungsionalitas Filter Kategori dan Detail Proyek ---

  const filterButtons = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");
  const modal = document.getElementById("project-detail-modal");
  const closeBtn = document.querySelector(".close-btn");

  // 1. Filter Kategori
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Update tombol aktif
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const category = button.getAttribute("data-category");

      // Tampilkan/sembunyikan item dengan transisi
      portfolioItems.forEach((item) => {
        const itemClasses = item.className; // Ambil semua class
        if (category === "all" || itemClasses.includes(category)) {
          item.style.display = "block";
          setTimeout(() => (item.style.opacity = "1"), 10); // sedikit delay untuk transisi
        } else {
          item.style.opacity = "0";
          setTimeout(() => (item.style.display = "none"), 300); // setelah transisi, sembunyikan
        }
      });
    });
  });

  // 2. Data Proyek (Simulasi - Ganti dengan data nyata atau API)
  // Tambahkan properti `image` atau `video` untuk media detail
  const projectData = {
    vid001: {
      title: "Video Iklan Produk Makanan",
      description:
        "Proyek videografi ini berfokus pada pembuatan iklan media sosial untuk produk makanan cepat saji. Tujuannya adalah menonjolkan tekstur dan daya tarik visual makanan. Video ini dioptimalkan untuk performa di platform digital.",
      category: "Videografi",
      tools: "Adobe Premiere Pro, Adobe After Effects, DaVinci Resolve",
      image:
        "https://via.placeholder.com/800x450/336699/FFFFFF?text=Video+Iklan+Detail",
      video: "https://www.w3schools.com/html/mov_bbb.mp4", // Contoh video mp4
      link: "#", // Ganti dengan link proyek jika ada
    },
    des002: {
      title: "Branding Kit Perusahaan Startup",
      description:
        "Penyusunan panduan merek lengkap, termasuk logo, palet warna, tipografi, dan aset web untuk startup teknologi baru. Tujuannya menciptakan identitas merek yang kuat dan konsisten.",
      category: "Desain Grafis, Branding",
      tools: "Adobe Illustrator, Figma, Adobe Photoshop",
      image:
        "https://via.placeholder.com/800x450/663399/FFFFFF?text=Branding+Kit+Detail",
      link: "#",
    },
    ui003: {
      title: "Desain Aplikasi Mobile E-commerce",
      description:
        "Perancangan User Interface (UI) dan User Experience (UX) untuk aplikasi belanja online, berfokus pada kemudahan navigasi, visual menarik, dan proses checkout yang cepat.",
      category: "UI/UX",
      tools: "Figma, Adobe XD, Sketch",
      image:
        "https://via.placeholder.com/800x450/996633/FFFFFF?text=Aplikasi+UI/UX+Detail",
      link: "#",
    },
    vid004: {
      title: "Motion Graphic Penjelasan Konsep",
      description:
        "Pembuatan video penjelasan singkat (explainer video) berdurasi 60 detik untuk mengenalkan layanan baru perusahaan B2B menggunakan motion graphic yang menarik dan informatif.",
      category: "Videografi",
      tools: "Adobe After Effects, Ilustrator, Cinema 4D",
      image:
        "https://via.placeholder.com/800x450/339966/FFFFFF?text=Motion+Graphic+Detail",
      link: "#",
    },
    des005: {
      title: "Desain Infografis Data Ilmiah",
      description:
        "Visualisasi data kompleks menjadi infografis yang mudah dipahami dan menarik secara visual untuk publikasi ilmiah.",
      category: "Desain Grafis",
      tools: "Adobe Illustrator, Tableau, PowerBI",
      image:
        "https://via.placeholder.com/800x450/993366/FFFFFF?text=Infografis+Detail",
      link: "#",
    },
    bra006: {
      title: "Proyek Rebranding Kafe Lokal",
      description:
        "Membantu kafe lokal dalam proses rebranding menyeluruh, mulai dari logo baru, menu, hingga materi pemasaran digital.",
      category: "Branding, Desain Grafis",
      tools: "Adobe Illustrator, Procreate",
      image:
        "https://via.placeholder.com/800x450/669933/FFFFFF?text=Rebranding+Detail",
      link: "#",
    },
  };

  // 3. Project Detail Page (Modal)
  portfolioItems.forEach((item) => {
    item.addEventListener("click", () => {
      const projectId = item.getAttribute("data-project-id");
      const data = projectData[projectId];

      if (data) {
        document.getElementById("detail-title").textContent = data.title;
        document.getElementById("detail-description").textContent =
          data.description;
        document.getElementById("detail-category").textContent = data.category;
        document.getElementById("detail-tools").textContent = data.tools;

        // Atur media (gambar atau video)
        const detailImage = document.getElementById("detail-image");
        const detailVideo = document.getElementById("detail-video");
        const detailMediaArea = document.getElementById("detail-media-area");

        detailImage.style.display = "none";
        detailVideo.style.display = "none";
        detailVideo.pause(); // Hentikan video jika ada

        if (data.video) {
          detailVideo.src = data.video;
          detailVideo.style.display = "block";
          detailMediaArea.innerHTML = ""; // Hapus placeholder
          detailMediaArea.appendChild(detailVideo);
        } else if (data.image) {
          detailImage.src = data.image;
          detailImage.style.display = "block";
          detailMediaArea.innerHTML = ""; // Hapus placeholder
          detailMediaArea.appendChild(detailImage);
        } else {
          detailMediaArea.innerHTML = "<span>Media Tidak Tersedia</span>"; // Jika tidak ada media
        }

        // Atur link proyek
        const detailLink = document.getElementById("detail-link");
        if (data.link && data.link !== "#") {
          detailLink.href = data.link;
          detailLink.style.display = "inline-block";
        } else {
          detailLink.style.display = "none";
        }

        modal.style.display = "block";
      }
    });
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
    document.getElementById("detail-video").pause(); // Pastikan video berhenti
  });

  window.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.style.display = "none";
      document.getElementById("detail-video").pause(); // Pastikan video berhenti
    }
  });

  // --- Fungsionalitas Toggle Menu Navigasi (Mobile) ---
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("header nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      nav.classList.toggle("active");
    });
  }
});
