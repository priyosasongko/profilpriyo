/* =========================================================
   PRIYO SASONGKO PORTFOLIO — script.js
   Semua fitur interaktif ada di file ini.

   Daftar isi:
   0. Pengaturan & fungsi bantu
   1. Tema dark/light
   2. Menu mobile (hamburger)
   3. Navbar: efek scroll, menu aktif, back to top
   4. Efek mengetik di hero
   5. Scroll reveal (animasi muncul)
   6. Bintang kosmik (canvas ringan)
   7. Proyek: kartu + filter
   8. Modal detail proyek
   9. Form kontak (validasi)
   10. Link placeholder & gambar yang belum ada
   11. Menjalankan semuanya
   ========================================================= */

(function () {
  "use strict";

  /* ---------------------------------------------------------
     0. PENGATURAN & FUNGSI BANTU
     --------------------------------------------------------- */

  /* Jika nanti kamu punya alamat Formspree, tempel di sini.
     Contoh: "https://formspree.io/f/abcdwxyz"
     Selama masih kosong (""), form TIDAK mengirim apa pun. */
  const FORM_ENDPOINT = "";

  /* Kata-kata yang diketik di hero. Silakan ubah. */
  const TYPING_WORDS = [
    "Web Development",
    "Information Systems",
    "UI/UX Design",
    "Database Management",
    "Technology"
  ];

  /* Pemilih elemen singkat */
  const $ = (selector, scope) => (scope || document).querySelector(selector);
  const $$ = (selector, scope) => Array.from((scope || document).querySelectorAll(selector));

  /* Apakah pengguna meminta animasi dikurangi di perangkatnya? */
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Membuat elemen HTML dengan class dan teks */
  function createEl(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  /* Memasang ulang ikon Lucide (dipanggil setelah membuat elemen baru) */
  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  /* Notifikasi kecil di bawah layar */
  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 3500);
  }

  /* Hanya izinkan link yang diawali http:// atau https:// */
  function isValidUrl(url) {
    return typeof url === "string" && /^https?:\/\//i.test(url.trim());
  }

  /* Mengambil inisial dari judul, contoh: "Gym Workout Planner" -> "GW" */
  function getInitials(text) {
    return String(text || "")
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map(function (word) { return word.charAt(0).toUpperCase(); })
      .join("");
  }

  /* Menjalankan satu fitur dengan aman: jika error, fitur lain tetap jalan */
  function safeRun(name, fn) {
    try {
      fn();
    } catch (error) {
      console.error("Fitur '" + name + "' gagal dijalankan:", error);
    }
  }


  /* ---------------------------------------------------------
     1. TEMA DARK / LIGHT
     Pilihan tema disimpan di localStorage dengan kunci "theme".
     --------------------------------------------------------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    const toggle = $("#themeToggle");
    if (toggle) {
      toggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Ganti ke mode terang" : "Ganti ke mode gelap"
      );
    }

    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0b0820" : "#faf8ff");

    /* Warna bintang ikut berubah mengikuti tema */
    refreshStarColor();
  }

  function initTheme() {
    const toggle = $("#themeToggle");
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current);

    if (!toggle) return;
    toggle.addEventListener("click", function () {
      const now = document.documentElement.getAttribute("data-theme");
      const next = now === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("theme", next);
      } catch (error) {
        /* localStorage bisa diblokir browser; tema tetap berganti, hanya tidak tersimpan */
      }
    });
  }


  /* ---------------------------------------------------------
     2. MENU MOBILE (HAMBURGER)
     --------------------------------------------------------- */
  function setMenu(open) {
    const menu = $("#navMenu");
    const toggle = $("#navToggle");
    if (!menu || !toggle) return;

    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    document.body.classList.toggle("menu-open", open);
  }

  function isMenuOpen() {
    const menu = $("#navMenu");
    return !!menu && menu.classList.contains("open");
  }

  function initMobileMenu() {
    const menu = $("#navMenu");
    const toggle = $("#navToggle");
    const navbar = $("#navbar");
    if (!menu || !toggle) return;

    toggle.addEventListener("click", function () {
      setMenu(!isMenuOpen());
    });

    /* Menu menutup otomatis setelah salah satu link ditekan */
    $$("a", menu).forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    /* Menutup menu saat menekan area di luar navbar */
    document.addEventListener("click", function (event) {
      if (isMenuOpen() && navbar && !navbar.contains(event.target)) {
        setMenu(false);
      }
    });

    /* Menutup menu jika layar diperlebar ke ukuran desktop */
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && isMenuOpen()) setMenu(false);
    });
  }


  /* ---------------------------------------------------------
     3. NAVBAR: EFEK SCROLL, MENU AKTIF, BACK TO TOP
     --------------------------------------------------------- */
  function initScrollEffects() {
    const navbar = $("#navbar");
    const backToTop = $("#backToTop");
    const navLinks = $$(".nav-link");
    const sections = $$("main section[id]");
    let ticking = false;

    function updateActiveLink() {
      const position = window.scrollY + 140;
      let currentId = "home";

      sections.forEach(function (section) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= position) currentId = section.id;
      });

      /* Jika sudah di dasar halaman, anggap berada di Contact */
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) currentId = "contact";

      /* Section Sertifikat tidak punya menu sendiri, ikut menu Experience */
      const linkId = currentId === "certificates" ? "experience" : currentId;

      navLinks.forEach(function (link) {
        link.classList.toggle("active", link.getAttribute("href") === "#" + linkId);
      });
    }

    function onScroll() {
      if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 20);
      if (backToTop) backToTop.classList.toggle("show", window.scrollY > 500);
      updateActiveLink();
      ticking = false;
    }

    /* requestAnimationFrame menjaga scroll tetap ringan */
    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(onScroll);
        ticking = true;
      }
    }, { passive: true });

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
      });
    }

    onScroll();
  }


  /* ---------------------------------------------------------
     4. EFEK MENGETIK DI HERO
     --------------------------------------------------------- */
  function initTyping() {
    const target = $("#typingText");
    if (!target) return;

    /* Pengguna yang mengurangi animasi: tampilkan teks diam saja */
    if (prefersReducedMotion) {
      target.textContent = TYPING_WORDS[0];
      const cursor = $(".cursor");
      if (cursor) cursor.style.display = "none";
      return;
    }

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const word = TYPING_WORDS[wordIndex];
      let delay = deleting ? 45 : 85;

      if (!deleting) {
        charIndex++;
        if (charIndex === word.length) {
          deleting = true;
          delay = 1600; /* jeda saat kata selesai diketik */
        }
      } else {
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % TYPING_WORDS.length;
          delay = 350;
        }
      }

      target.textContent = word.slice(0, charIndex);
      setTimeout(tick, delay);
    }

    tick();
  }


  /* ---------------------------------------------------------
     5. SCROLL REVEAL
     Elemen ber-class "reveal" muncul halus saat terlihat.
     --------------------------------------------------------- */
  function initReveal() {
    const items = $$(".reveal");

    /* Browser lama tanpa IntersectionObserver: tampilkan semuanya */
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (item) { item.classList.add("visible"); });
      return;
    }

    /* Class ini mengaktifkan keadaan awal (tersembunyi) di CSS */
    document.documentElement.classList.add("js-ready");

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    items.forEach(function (item) { observer.observe(item); });
  }


  /* ---------------------------------------------------------
     6. BINTANG KOSMIK (CANVAS)
     Ringan: jumlah bintang dibatasi dan animasi berhenti
     saat tab tidak aktif.
     --------------------------------------------------------- */
  let refreshStarColor = function () {}; /* diisi oleh initStars */

  function initStars() {
    const canvas = $("#starsCanvas");
    if (!canvas || !canvas.getContext) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let stars = [];
    let color = "255, 255, 255";
    let frameId = null;

    function readColor() {
      const value = getComputedStyle(document.documentElement).getPropertyValue("--star-color").trim();
      color = value || "255, 255, 255";
    }

    function setup() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.min(110, Math.floor((width * height) / 14000));
      stars = [];
      for (let i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.3 + 0.3,
          alpha: Math.random() * 0.5 + 0.25,
          speed: Math.random() * 0.12 + 0.02,
          phase: Math.random() * Math.PI * 2
        });
      }
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);

      stars.forEach(function (star) {
        const twinkle = 0.65 + 0.35 * Math.sin(time / 1000 + star.phase);
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + color + ", " + (star.alpha * twinkle).toFixed(3) + ")";
        ctx.fill();

        /* Bintang bergerak sangat pelan ke atas */
        star.y -= star.speed;
        if (star.y < -2) {
          star.y = height + 2;
          star.x = Math.random() * width;
        }
      });
    }

    function loop(time) {
      draw(time);
      frameId = window.requestAnimationFrame(loop);
    }

    function start() {
      if (prefersReducedMotion) {
        draw(0); /* gambar sekali saja, tanpa gerakan */
        return;
      }
      if (frameId === null) frameId = window.requestAnimationFrame(loop);
    }

    function stop() {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
    }

    refreshStarColor = function () {
      readColor();
      if (prefersReducedMotion) draw(0);
    };

    readColor();
    setup();
    start();

    /* Hemat baterai: berhenti saat tab disembunyikan */
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop();
      else start();
    });

    /* Hitung ulang hanya jika ukuran layar berubah cukup besar
       (agar tidak berulang saat address bar HP naik turun) */
    window.addEventListener("resize", function () {
      if (window.innerWidth !== width || Math.abs(window.innerHeight - height) > 150) {
        setup();
        if (prefersReducedMotion) draw(0);
      }
    });
  }


  /* ---------------------------------------------------------
     7. PROYEK: KARTU + FILTER
     Data diambil dari projects.js
     --------------------------------------------------------- */
  let projectList = [];

  function createProjectCard(project) {
    const card = createEl("article", "project-card glass");

    /* Thumbnail (jika file gambar belum ada, tampil inisial) */
    const thumb = createEl("div", "project-thumb");
    thumb.dataset.initials = getInitials(project.title);

    if (project.thumbnail) {
      const image = document.createElement("img");
      image.src = project.thumbnail;
      image.alt = "Thumbnail proyek " + project.title;
      image.loading = "lazy";
      image.addEventListener("error", function () {
        image.classList.add("img-error");
      });
      thumb.appendChild(image);
    }

    if (project.isPlaceholder) {
      thumb.appendChild(createEl("span", "project-badge", "Contoh"));
    }
    card.appendChild(thumb);

    /* Isi kartu */
    const body = createEl("div", "project-body");
    const categoryLabel = projectCategories[project.category] || project.category;
    body.appendChild(createEl("span", "project-category", categoryLabel));
    body.appendChild(createEl("h3", "project-title", project.title));
    body.appendChild(createEl("p", "project-desc", project.shortDesc));

    const techList = createEl("ul", "tag-list project-tech");
    (project.technologies || []).forEach(function (tech) {
      techList.appendChild(createEl("li", "tag", tech));
    });
    body.appendChild(techList);

    /* Tombol aksi */
    const actions = createEl("div", "project-actions");

    const detailButton = createEl("button", "btn btn-primary btn-sm");
    detailButton.type = "button";
    detailButton.dataset.projectId = String(project.id);
    detailButton.innerHTML = '<i data-lucide="eye"></i> View Details';
    actions.appendChild(detailButton);

    if (isValidUrl(project.demo)) {
      const demoLink = createEl("a", "btn btn-outline btn-sm");
      demoLink.href = project.demo;
      demoLink.target = "_blank";
      demoLink.rel = "noopener noreferrer";
      demoLink.setAttribute("aria-label", "Live Demo " + project.title);
      demoLink.innerHTML = '<i data-lucide="external-link"></i> Live Demo';
      actions.appendChild(demoLink);
    }

    if (isValidUrl(project.github)) {
      const githubLink = createEl("a", "btn btn-outline btn-sm");
      githubLink.href = project.github;
      githubLink.target = "_blank";
      githubLink.rel = "noopener noreferrer";
      githubLink.setAttribute("aria-label", "GitHub " + project.title);
      githubLink.innerHTML = '<i data-lucide="github"></i> GitHub';
      actions.appendChild(githubLink);
    }

    body.appendChild(actions);
    card.appendChild(body);
    return card;
  }

  function renderProjects(filter) {
    const grid = $("#projectGrid");
    const emptyMessage = $("#projectEmpty");
    if (!grid) return;

    const visibleProjects = filter === "all"
      ? projectList
      : projectList.filter(function (project) { return project.category === filter; });

    grid.replaceChildren();
    visibleProjects.forEach(function (project) {
      grid.appendChild(createProjectCard(project));
    });

    if (emptyMessage) emptyMessage.hidden = visibleProjects.length > 0;
    refreshIcons();
  }

  function initProjects() {
    const grid = $("#projectGrid");
    const filterBar = $("#projectFilters");
    const counter = $("#statProjects");
    if (!grid) return;

    if (typeof projects === "undefined" || typeof projectCategories === "undefined") {
      console.error("Data proyek tidak ditemukan. Pastikan js/projects.js dimuat sebelum script.js.");
      return;
    }

    projectList = projects;
    if (counter) counter.textContent = String(projectList.length);

    renderProjects("all");

    /* Tombol filter */
    if (filterBar) {
      filterBar.addEventListener("click", function (event) {
        const button = event.target.closest(".filter-btn");
        if (!button) return;

        $$(".filter-btn", filterBar).forEach(function (item) {
          item.classList.toggle("active", item === button);
        });
        renderProjects(button.dataset.filter || "all");
      });
    }

    /* Tombol "View Details" (satu listener untuk semua kartu) */
    grid.addEventListener("click", function (event) {
      const button = event.target.closest("[data-project-id]");
      if (!button) return;

      const found = projectList.find(function (project) {
        return String(project.id) === button.dataset.projectId;
      });
      if (found) openModal(found);
    });
  }


  /* ---------------------------------------------------------
     8. MODAL DETAIL PROYEK
     --------------------------------------------------------- */
  let lastFocusedElement = null;

  function setModalText(id, text) {
    const element = $("#" + id);
    if (element) element.textContent = text || "-";
  }

  function setModalLink(id, url) {
    const link = $("#" + id);
    if (!link) return false;

    if (isValidUrl(url)) {
      link.href = url;
      link.hidden = false;
      return true;
    }
    link.removeAttribute("href");
    link.hidden = true;
    return false;
  }

  function openModal(project) {
    const modal = $("#projectModal");
    if (!modal) return;

    lastFocusedElement = document.activeElement;

    /* Gambar */
    const media = $("#modalMedia");
    const image = $("#modalImage");
    if (media) media.dataset.initials = getInitials(project.title);
    if (image) {
      image.classList.remove("img-error");
      if (project.thumbnail) {
        image.src = project.thumbnail;
        image.alt = "Gambar proyek " + project.title;
      } else {
        image.removeAttribute("src");
        image.alt = "";
        image.classList.add("img-error");
      }
    }

    /* Teks */
    setModalText("modalCategory", projectCategories[project.category] || project.category);
    setModalText("modalTitle", project.title);
    setModalText("modalDescription", project.description);
    setModalText("modalGoal", project.goal);
    setModalText("modalProblem", project.problem);
    setModalText("modalRole", project.role);
    setModalText("modalResult", project.result);

    const note = $("#modalNote");
    if (note) note.hidden = !project.isPlaceholder;

    /* Teknologi */
    const techList = $("#modalTech");
    if (techList) {
      techList.replaceChildren();
      (project.technologies || []).forEach(function (tech) {
        techList.appendChild(createEl("li", "tag", tech));
      });
    }

    /* Proses pengerjaan */
    const processList = $("#modalProcess");
    if (processList) {
      processList.replaceChildren();
      (project.process || []).forEach(function (step) {
        processList.appendChild(createEl("li", "", step));
      });
    }

    /* Link GitHub dan Live Demo (disembunyikan jika kosong) */
    const hasGithub = setModalLink("modalGithub", project.github);
    const hasDemo = setModalLink("modalDemo", project.demo);
    const linkBox = $(".modal-links", modal);
    if (linkBox) linkBox.hidden = !(hasGithub || hasDemo);

    /* Tampilkan modal */
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    const dialog = $(".modal-dialog", modal);
    if (dialog) dialog.scrollTop = 0;

    setTimeout(function () {
      const closeButton = $("#modalClose");
      if (closeButton) closeButton.focus();
    }, 60);

    refreshIcons();
  }

  function closeModal() {
    const modal = $("#projectModal");
    if (!modal || !modal.classList.contains("open")) return;

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    /* Kembalikan fokus ke tombol yang tadi ditekan */
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function initModal() {
    const modal = $("#projectModal");
    if (!modal) return;

    /* Tombol close dan klik area gelap di luar kotak */
    modal.addEventListener("click", function (event) {
      if (event.target.closest("[data-close-modal]") || event.target.closest("#modalClose")) {
        closeModal();
      }
    });

    /* Gambar modal yang gagal dimuat disembunyikan */
    const image = $("#modalImage");
    if (image) {
      image.addEventListener("error", function () {
        if (image.getAttribute("src")) image.classList.add("img-error");
      });
    }

    /* Tombol Tab tetap berputar di dalam modal */
    modal.addEventListener("keydown", function (event) {
      if (event.key !== "Tab" || !modal.classList.contains("open")) return;

      const focusable = $$("a[href], button:not([disabled])", modal).filter(function (item) {
        return !item.hidden && item.offsetParent !== null;
      });
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  /* Tombol Escape menutup modal, atau menu mobile jika terbuka */
  function initEscapeKey() {
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;

      const modal = $("#projectModal");
      if (modal && modal.classList.contains("open")) {
        closeModal();
      } else if (isMenuOpen()) {
        setMenu(false);
      }
    });
  }


  /* ---------------------------------------------------------
     9. FORM KONTAK
     Form hanya memvalidasi input. Pesan BARU terkirim jika
     FORM_ENDPOINT (di bagian paling atas file) sudah diisi.
     --------------------------------------------------------- */
  const formRules = {
    name: {
      isValid: function (value) { return value.length >= 2; },
      message: "Nama minimal 2 karakter."
    },
    email: {
      isValid: function (value) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value); },
      message: "Masukkan alamat email yang valid, contoh: nama@email.com."
    },
    subject: {
      isValid: function (value) { return value.length >= 3; },
      message: "Subject minimal 3 karakter."
    },
    message: {
      isValid: function (value) { return value.length >= 10; },
      message: "Pesan minimal 10 karakter."
    }
  };

  function validateField(form, fieldName) {
    const input = form.elements[fieldName];
    const errorBox = $("#" + fieldName + "Error");
    const group = input.closest(".form-group");
    const valid = formRules[fieldName].isValid(input.value.trim());

    group.classList.toggle("has-error", !valid);
    input.setAttribute("aria-invalid", String(!valid));
    if (errorBox) errorBox.textContent = valid ? "" : formRules[fieldName].message;
    return valid;
  }

  function initContactForm() {
    const form = $("#contactForm");
    const status = $("#formStatus");
    if (!form || !status) return;

    const submitButton = $('button[type="submit"]', form);

    function setStatus(type, message) {
      status.className = "form-status " + type;
      status.textContent = message;
    }

    /* Hapus pesan error saat pengguna mulai memperbaiki isian */
    Object.keys(formRules).forEach(function (fieldName) {
      form.elements[fieldName].addEventListener("input", function () {
        const group = form.elements[fieldName].closest(".form-group");
        if (group.classList.contains("has-error")) validateField(form, fieldName);
      });
    });

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      setStatus("", "");

      /* 1. Validasi semua kolom */
      let firstInvalid = null;
      Object.keys(formRules).forEach(function (fieldName) {
        const valid = validateField(form, fieldName);
        if (!valid && !firstInvalid) firstInvalid = form.elements[fieldName];
      });

      if (firstInvalid) {
        firstInvalid.focus();
        setStatus("error", "Periksa kembali kolom yang ditandai merah.");
        return;
      }

      /* 2. Belum terhubung ke layanan email: jangan pura-pura terkirim */
      if (!FORM_ENDPOINT) {
        setStatus(
          "info",
          "Isian sudah valid, tetapi form ini belum terhubung ke layanan email sehingga pesan belum terkirim. " +
          "Silakan hubungi lewat email atau WhatsApp di samping."
        );
        return;
      }

      /* 3. Sudah terhubung (Formspree): kirim pesan */
      if (submitButton) submitButton.disabled = true;
      setStatus("info", "Mengirim pesan...");

      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });

        if (response.ok) {
          setStatus("success", "Terima kasih! Pesanmu berhasil dikirim.");
          form.reset();
        } else {
          setStatus("error", "Pesan gagal dikirim. Coba lagi nanti atau hubungi lewat email.");
        }
      } catch (error) {
        setStatus("error", "Terjadi masalah koneksi. Periksa internetmu lalu coba lagi.");
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }


  /* ---------------------------------------------------------
     10. LINK PLACEHOLDER & GAMBAR YANG BELUM ADA
     --------------------------------------------------------- */
  function initPlaceholderLinks() {
    /* Link href="#" (misalnya View Certificate) hanya memunculkan petunjuk */
    $$('a[href="#"]').forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        showToast(link.dataset.placeholder || "Link ini masih placeholder. Ganti di index.html.");
      });
    });
  }

  function initImageFallback() {
    /* Gambar yang tidak ditemukan disembunyikan agar inisial cadangan tampil */
    $$("img").forEach(function (image) {
      function hide() {
        if (image.getAttribute("src")) image.classList.add("img-error");
      }
      image.addEventListener("error", hide);
      if (image.complete && image.naturalWidth === 0) hide();
    });
  }

  function initFooterYear() {
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* Menutup layar loading */
  function hideLoader() {
    const loader = $("#loader");
    if (!loader) return;
    loader.classList.add("hide");
    setTimeout(function () { loader.style.display = "none"; }, 600);
  }


  /* ---------------------------------------------------------
     11. MENJALANKAN SEMUANYA
     --------------------------------------------------------- */
  function init() {
    safeRun("bintang", initStars);
    safeRun("tema", initTheme);
    safeRun("menu mobile", initMobileMenu);
    safeRun("efek scroll", initScrollEffects);
    safeRun("efek mengetik", initTyping);
    safeRun("proyek", initProjects);
    safeRun("modal", initModal);
    safeRun("tombol escape", initEscapeKey);
    safeRun("form kontak", initContactForm);
    safeRun("link placeholder", initPlaceholderLinks);
    safeRun("gambar cadangan", initImageFallback);
    safeRun("tahun footer", initFooterYear);
    safeRun("ikon", refreshIcons);
    safeRun("scroll reveal", initReveal);

    /* Loading ditutup setelah semua file selesai dimuat */
    if (document.readyState === "complete") {
      hideLoader();
    } else {
      window.addEventListener("load", hideLoader);
    }
    setTimeout(hideLoader, 2500); /* cadangan jika ada file lambat */
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();