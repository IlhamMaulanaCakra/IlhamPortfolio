(function () {
  "use strict";

  var DATA = window.PORTFOLIO_DATA;
  if (!DATA || typeof DATA !== "object") {
    console.warn("[Portofolio] window.PORTFOLIO_DATA tidak ditemukan. Periksa syntax file data.js.");
    var fallbackMain = document.getElementById("app-main");
    if (fallbackMain) {
      fallbackMain.innerHTML =
        '<div class="page-container"><div class="card"><h2>Data tidak terbaca</h2><p>File <code>data.js</code> belum termuat atau memiliki kesalahan tanda baca (koma/kutip). Buka Inspect &rarr; Console untuk melihat baris kesalahannya.</p></div></div>';
    }
    return;
  }

  var UI = {
    id: {
      nav: {
        beranda: "Beranda",
        proyek: "Proyek & Karya",
        riwayat: "Riwayat",
        sertifikasi: "Sertifikasi",
        keahlian: "Keahlian & Tools",
        kontak: "Kontak & CV"
      },
      pages: {
        proyekTitle: "Proyek & Karya",
        proyekSub: "Daftar proyek perangkat lunak, eksperimen AI/data, dan riset atau thesis.",
        riwayatTitle: "Riwayat Pendidikan, Kerja & Organisasi",
        riwayatSub: "Pengalaman akademik, profesional, dan kontribusi organisasi secara ringkas.",
        sertifikasiTitle: "Sertifikasi & Pelatihan",
        sertifikasiSub: "Pelatihan teknis, spesialisasi, dan pencapaian pendukung.",
        keahlianTitle: "Keahlian & Tools",
        keahlianSub: "Kemampuan inti beserta konteks penggunaannya dalam proyek nyata.",
        kontakTitle: "Kontak Bisnis & Unduh CV",
        kontakSub: "Saluran komunikasi resmi untuk keperluan rekrutmen, proyek, atau kolaborasi riset."
      },
      home: {
        thesisSection: "Tugas Akhir / Thesis",
        independentProjects: "Proyek Independen Pilihan",
        pinnedProjects: "Proyek & Riset Pilihan",
        pinnedHistory: "Ringkasan Riwayat",
        coreSkills: "Ringkasan Keahlian",
        seeAll: "Lihat semua",
        seeDetail: "Lihat selengkapnya"
      },
      projects: {
        academicHeading: "Proyek Akademik / Kuliah",
        independentHeading: "Proyek Independen / Side Projects"
      },
      actions: {
        downloadCv: "Unduh CV (PDF)",
        whatsapp: "WhatsApp Bisnis",
        copyEmail: "Salin Email",
        copied: "Email disalin",
        copyFail: "Gagal menyalin otomatis. Email: ",
        github: "GitHub",
        linkedin: "LinkedIn",
        openLink: "Buka Tautan",
        repo: "Kode / Repo",
        demo: "Demo",
        paper: "Naskah / PDF",
        docs: "Dokumentasi",
        credential: "Lihat Kredensial",
        detailsOpen: "Lihat detail",
        backToTop: "Ke atas",
        themeToDark: "Mode Gelap",
        themeToLight: "Mode Terang",
        menuOpen: "Buka menu navigasi",
        menuClose: "Tutup menu navigasi"
      },
      labels: {
        methodology: "Metodologi / Pendekatan",
        metrics: "Hasil / Status Evaluasi",
        details: "Catatan Tambahan",
        emailLabel: "Email Bisnis",
        whatsappLabel: "WhatsApp Bisnis",
        cvLabel: "Curriculum Vitae",
        emptyList: "Belum ada item yang ditampilkan.",
        categories: {
          education: "Pendidikan",
          kkp: "Kuliah Kerja Praktik",
          work: "Pengalaman Kerja",
          organization: "Organisasi"
        },
        types: {
          software: "Software",
          "ai-data": "AI & Data",
          research: "Riset & Thesis"
        }
      }
    },
    en: {
      nav: {
        beranda: "Home",
        proyek: "Projects & Work",
        riwayat: "History",
        sertifikasi: "Certifications",
        keahlian: "Skills & Tools",
        kontak: "Contact & CV"
      },
      pages: {
        proyekTitle: "Projects & Work",
        proyekSub: "Software engineering prototypes, AI/data experiments, and academic research or thesis.",
        riwayatTitle: "Education, Experience & Organization",
        riwayatSub: "Concise academic background, work experience, and organizational involvement.",
        sertifikasiTitle: "Certifications & Training",
        sertifikasiSub: "Technical training, specializations, and supporting credentials.",
        keahlianTitle: "Skills & Tools",
        keahlianSub: "Core capabilities paired with how they are applied in real work.",
        kontakTitle: "Business Contact & CV",
        kontakSub: "Direct professional channels for recruitment, projects, or research collaboration."
      },
      home: {
        thesisSection: "Undergraduate Thesis",
        independentProjects: "Selected Independent Projects",
        pinnedProjects: "Selected Projects & Research",
        pinnedHistory: "History Overview",
        coreSkills: "Core Capabilities",
        seeAll: "View all",
        seeDetail: "View details"
      },
      projects: {
        academicHeading: "Academic & Coursework",
        independentHeading: "Independent & Side Projects"
      },
      actions: {
        downloadCv: "Download CV (PDF)",
        whatsapp: "Business WhatsApp",
        copyEmail: "Copy Email",
        copied: "Email copied",
        copyFail: "Copy failed. Email: ",
        github: "GitHub",
        linkedin: "LinkedIn",
        openLink: "Open Link",
        repo: "Source / Repo",
        demo: "Demo",
        paper: "Paper / PDF",
        docs: "Docs",
        credential: "View Credential",
        detailsOpen: "Show details",
        backToTop: "Back to top",
        themeToDark: "Dark Mode",
        themeToLight: "Light Mode",
        menuOpen: "Open navigation menu",
        menuClose: "Close navigation menu"
      },
      labels: {
        methodology: "Methodology / Approach",
        metrics: "Outcome / Evaluation Status",
        details: "Additional Notes",
        emailLabel: "Business Email",
        whatsappLabel: "Business WhatsApp",
        cvLabel: "Curriculum Vitae",
        emptyList: "No items published yet.",
        categories: {
          education: "Education",
          kkp: "Practical Work (KKP)",
          work: "Work Experience",
          organization: "Organization"
        },
        types: {
          software: "Software",
          "ai-data": "AI & Data",
          research: "Research & Thesis"
        }
      }
    }
  };

  var ALL_ROUTES = ["beranda", "proyek", "riwayat", "sertifikasi", "keahlian", "kontak"];

  function getActiveRoutes() {
    var routes = ["beranda"];
    if ((DATA.projects || []).filter(isVisible).length > 0) routes.push("proyek");
    if ((DATA.history || []).filter(isVisible).length > 0) routes.push("riwayat");
    if ((DATA.certifications || []).filter(isVisible).length > 0) routes.push("sertifikasi");
    if ((DATA.skillGroups || []).filter(isVisible).length > 0) routes.push("keahlian");
    routes.push("kontak");
    return routes;
  }

  var state = {
    lang: resolveInitialLang(),
    theme: document.documentElement.getAttribute("data-theme") || "light",
    route: "beranda"
  };
  state.route = resolveRouteFromHash();

  function resolveInitialLang() {
    var def = (DATA.meta && DATA.meta.defaultLang === "en") ? "en" : "id";
    try {
      var saved = localStorage.getItem("portfolio_lang");
      if (saved === "id" || saved === "en") return saved;
    } catch (e) {}
    return def;
  }

  function resolveRouteFromHash() {
    var activeRoutes = getActiveRoutes();
    var raw = (window.location.hash || "").replace(/^#\/?/, "").trim().toLowerCase();
    return activeRoutes.indexOf(raw) !== -1 ? raw : "beranda";
  }

  // Helper terjemahan dengan fallback otomatis ke bahasa Indonesia
  function t(val, lang) {
    var target = lang || state.lang;
    if (val === null || val === undefined) return "";
    if (typeof val === "string") return val;
    if (typeof val === "object") {
      var picked = val[target];
      if (typeof picked === "string" && picked.trim() !== "") return picked;
      if (Array.isArray(picked) && picked.length > 0) return picked;
      var fallback = val.id;
      if (typeof fallback === "string") return fallback;
      if (Array.isArray(fallback)) return fallback;
    }
    return "";
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    var raw = String(url == null ? "" : url).trim();
    if (!raw) return "";
    if (raw.indexOf("./") === 0 || raw.indexOf("/") === 0 || raw.indexOf("../") === 0) {
      return raw;
    }
    if (/^https?:\/\//i.test(raw)) {
      return raw;
    }
    return "";
  }

  function buildWhatsAppUrl() {
    var contacts = DATA.contacts || {};
    var digits = String(contacts.whatsapp || "").replace(/\D/g, "");
    if (!digits) return "";
    var msg = t(contacts.whatsappMessage, state.lang);
    var url = "https://wa.me/" + digits;
    if (msg && msg.trim()) {
      url += "?text=" + encodeURIComponent(msg.trim());
    }
    return url;
  }

  function isVisible(item) {
    return item && item.visible !== false;
  }

  function icons(name) {
    switch (name) {
      case "beranda":
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V9.5z"/></svg>';
      case "proyek":
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></svg>';
      case "riwayat":
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
      case "sertifikasi":
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="5"/><path d="M9 13l-1 8 4-2 4 2-1-8"/></svg>';
      case "keahlian":
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>';
      case "kontak":
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>';
      case "download":
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>';
      case "copy":
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
      case "whatsapp":
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';
      case "external":
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>';
      case "chevron":
        return '<svg class="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
      case "pin":
        return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>';
      case "sun":
        return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
      case "moon":
        return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
      default:
        return "";
    }
  }

  function statusClass(status) {
    var s = String(status || "").toLowerCase();
    if (s.indexOf("thesis") !== -1) return "status-thesis";
    if (s.indexOf("progress") !== -1) return "status-progress";
    if (s.indexOf("proto") !== -1 || s.indexOf("beta") !== -1) return "status-prototype";
    if (s.indexOf("internal") !== -1) return "status-internal";
    return "status-completed";
  }

  function renderAvatar(cls) {
    var profile = DATA.profile || {};
    var avatar = safeUrl(profile.avatarUrl);
    var initials = escapeHtml(profile.initials || (profile.name ? profile.name.slice(0, 2).toUpperCase() : "P"));
    var alt = escapeHtml(profile.name || "Foto Profil");
    if (avatar) {
      return (
        '<img class="' + cls + '" src="' + escapeHtml(avatar) + '" alt="' + alt +
        '" data-fallback-initials="' + initials + '" />'
      );
    }
    return '<div class="' + cls + ' avatar-fallback" aria-label="' + alt + '">' + initials + "</div>";
  }

  function attachAvatarFallbacks(root) {
    var imgs = root.querySelectorAll("img[data-fallback-initials]");
    for (var i = 0; i < imgs.length; i++) {
      imgs[i].addEventListener("error", function () {
        var div = document.createElement("div");
        div.className = this.className + " avatar-fallback";
        div.textContent = this.getAttribute("data-fallback-initials") || "P";
        div.setAttribute("aria-label", this.getAttribute("alt") || "Avatar");
        if (this.parentNode) this.parentNode.replaceChild(div, this);
      });
    }
  }

  function renderQuickActions() {
    var dict = UI[state.lang].actions;
    var profile = DATA.profile || {};
    var contacts = DATA.contacts || {};
    var cvUrl = safeUrl(profile.cv && profile.cv.url);
    var waUrl = buildWhatsAppUrl();
    var email = String(contacts.email || "").trim();
    var github = safeUrl(contacts.github);
    var linkedin = safeUrl(contacts.linkedin);

    var parts = [];
    if (cvUrl) {
      var filename = escapeHtml((profile.cv && profile.cv.filename) || "CV.pdf");
      parts.push(
        '<a class="btn btn-primary" href="' + escapeHtml(cvUrl) + '" download="' + filename + '" target="_blank" rel="noopener noreferrer">' +
        icons("download") + "<span>" + escapeHtml(dict.downloadCv) + "</span></a>"
      );
    }
    if (waUrl) {
      parts.push(
        '<a class="btn" href="' + escapeHtml(waUrl) + '" target="_blank" rel="noopener noreferrer">' +
        icons("whatsapp") + "<span>" + escapeHtml(dict.whatsapp) + "</span></a>"
      );
    }
    if (email) {
      parts.push(
        '<button type="button" class="btn" data-copy-email="' + escapeHtml(email) + '">' +
        icons("copy") + "<span>" + escapeHtml(dict.copyEmail) + "</span></button>"
      );
    }
    if (github) {
      parts.push(
        '<a class="btn" href="' + escapeHtml(github) + '" target="_blank" rel="noopener noreferrer">' +
        icons("external") + "<span>" + escapeHtml(dict.github) + "</span></a>"
      );
    }
    if (linkedin) {
      parts.push(
        '<a class="btn" href="' + escapeHtml(linkedin) + '" target="_blank" rel="noopener noreferrer">' +
        icons("external") + "<span>" + escapeHtml(dict.linkedin) + "</span></a>"
      );
    }
    return parts.length ? '<div class="action-row">' + parts.join("") + "</div>" : "";
  }

  function renderProjectCard(project, compact) {
    var dict = UI[state.lang];
    var title = t(project.title);
    var summary = t(project.summary);
    var details = t(project.details);
    var methodology = t(project.methodology);
    var metrics = t(project.metrics);
    var typeLabel = dict.labels.types[project.type] || project.type || "";
    var statusText = String(project.status || "").trim();
    var yearText = String(project.year || "").trim();

    var eyebrowParts = [];
    if (yearText) eyebrowParts.push(yearText);
    if (typeLabel) eyebrowParts.push(typeLabel);

    var stackHtml = "";
    if (Array.isArray(project.stack) && project.stack.length > 0) {
      stackHtml = '<div class="tag-list">' + project.stack.map(function (s) {
        return '<span class="tag">' + escapeHtml(s) + "</span>";
      }).join("") + "</div>";
    }

    var links = project.links || {};
    var linkDefs = [
      { key: "repo", label: dict.actions.repo },
      { key: "demo", label: dict.actions.demo },
      { key: "paper", label: dict.actions.paper },
      { key: "docs", label: dict.actions.docs }
    ];
    var linkHtmlParts = [];
    for (var i = 0; i < linkDefs.length; i++) {
      var u = safeUrl(links[linkDefs[i].key]);
      if (u) {
        linkHtmlParts.push(
          '<a class="inline-link" href="' + escapeHtml(u) + '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(linkDefs[i].label) + " " + icons("external") + "</a>"
        );
      }
    }
    var linksHtml = linkHtmlParts.length ? '<div class="link-row">' + linkHtmlParts.join("") + "</div>" : "";

    var thumbHtml = "";
    var imgUrl = safeUrl(project.imageUrl);
    if (!compact && imgUrl) {
      thumbHtml = '<img class="project-thumb" src="' + escapeHtml(imgUrl) + '" alt="' + escapeHtml(title) + '" loading="lazy" />';
    }

    var accordionHtml = "";
    if (!compact && (details || methodology || metrics)) {
      var blocks = [];
      if (details) {
        blocks.push('<div class="detail-block"><div class="detail-label">' + escapeHtml(dict.labels.details) + "</div><p>" + escapeHtml(details) + "</p></div>");
      }
      if (methodology) {
        blocks.push('<div class="detail-block"><div class="detail-label">' + escapeHtml(dict.labels.methodology) + "</div><p>" + escapeHtml(methodology) + "</p></div>");
      }
      if (metrics) {
        blocks.push('<div class="detail-block"><div class="detail-label">' + escapeHtml(dict.labels.metrics) + "</div><p>" + escapeHtml(metrics) + "</p></div>");
      }
      accordionHtml =
        '<details class="accordion"><summary><span>' + escapeHtml(dict.actions.detailsOpen) +
        "</span>" + icons("chevron") + '</summary><div class="accordion-body">' + blocks.join("") + "</div></details>";
    }

    var titleHtml = compact
      ? '<a href="#proyek" class="card-title" style="display:inline-block">' + escapeHtml(title) + " &rarr;</a>"
      : '<h2 class="card-title">' + escapeHtml(title) + "</h2>";

    return (
      '<article class="card">' +
        '<div class="card-top">' +
          '<span class="card-eyebrow">' + escapeHtml(eyebrowParts.join(" · ")) + "</span>" +
          (statusText ? '<span class="status-badge ' + statusClass(statusText) + '">' + escapeHtml(statusText) + "</span>" : "") +
        "</div>" +
        thumbHtml +
        titleHtml +
        (summary ? '<p class="card-summary">' + escapeHtml(summary) + "</p>" : "") +
        stackHtml +
        linksHtml +
        accordionHtml +
      "</article>"
    );
  }

  function renderHistoryCard(item, compact) {
    var dict = UI[state.lang];
    var period = t(item.period);
    var catLabel = dict.labels.categories[item.category] || item.category || "";
    var title = t(item.title);
    var org = t(item.organization);
    var loc = t(item.location);
    var summary = t(item.summary);
    var details = t(item.details);

    var subParts = [];
    if (org) subParts.push(org);
    if (loc) subParts.push(loc);

    var accordionHtml = "";
    if (!compact && Array.isArray(details) && details.length > 0) {
      accordionHtml =
        '<details class="accordion"><summary><span>' + escapeHtml(dict.actions.detailsOpen) +
        "</span>" + icons("chevron") + '</summary><div class="accordion-body"><ul class="detail-list">' +
        details.map(function (d) { return "<li>" + escapeHtml(d) + "</li>"; }).join("") +
        "</ul></div></details>";
    }

    return (
      '<article class="card">' +
        '<div class="card-top">' +
          '<span class="card-eyebrow">' + escapeHtml(period) + "</span>" +
          (catLabel ? '<span class="tag">' + escapeHtml(catLabel) + "</span>" : "") +
        "</div>" +
        (compact
          ? '<a href="#riwayat" class="card-title">' + escapeHtml(title) + "</a>"
          : '<h2 class="card-title">' + escapeHtml(title) + "</h2>") +
        (subParts.length ? '<p class="card-subtitle">' + escapeHtml(subParts.join(" · ")) + "</p>" : "") +
        (summary ? '<p class="card-summary">' + escapeHtml(summary) + "</p>" : "") +
        accordionHtml +
      "</article>"
    );
  }

  function renderHome() {
    var dict = UI[state.lang];
    var p = DATA.profile || {};
    var headline = t(p.headline);
    var domicile = t(p.domicile);
    var bio = t(p.bio);
    var availShow = p.availability && p.availability.show && t(p.availability.text);

    var projects = (DATA.projects || []).filter(isVisible);
    var pinnedAcademic = projects.filter(function (x) { return x.pinned && x.group === "academic"; });
    var pinnedIndependent = projects.filter(function (x) { return x.pinned && x.group !== "academic"; });
    if (!pinnedAcademic.length && !pinnedIndependent.length) {
      pinnedIndependent = projects.slice(0, 2);
    }

    var history = (DATA.history || []).filter(isVisible);
    var pinnedHistory = history.filter(function (x) { return x.pinned; });
    if (!pinnedHistory.length) pinnedHistory = history.slice(0, 2);

    var skillGroups = (DATA.skillGroups || []).filter(isVisible);

    var html = [];
    html.push(
      '<section class="hero-card">' +
        '<div class="hero-top">' +
          renderAvatar("hero-avatar") +
          '<div class="hero-meta">' +
            (availShow ? '<span class="availability-pill"><span class="availability-dot" aria-hidden="true"></span>' + escapeHtml(t(p.availability.text)) + "</span>" : "") +
            '<h1 class="hero-title">' + escapeHtml(p.name || "") + "</h1>" +
            (headline ? '<p class="hero-headline">' + escapeHtml(headline) + "</p>" : "") +
            (domicile ? '<p class="hero-domicile">' + icons("pin") + "<span>" + escapeHtml(domicile) + "</span></p>" : "") +
          "</div>" +
        "</div>" +
        (bio ? '<p class="hero-bio">' + escapeHtml(bio) + "</p>" : "") +
        renderQuickActions() +
      "</section>"
    );

    if (pinnedAcademic.length) {
      html.push(
        '<section class="section">' +
          '<div class="section-header">' +
            '<a class="section-title-link" href="#proyek">' + escapeHtml(dict.home.thesisSection) + "</a>" +
            '<a class="section-more" href="#proyek">' + escapeHtml(dict.home.seeAll) + " &rarr;</a>" +
          "</div>" +
          '<div class="stack-list">' +
            pinnedAcademic.map(function (item) { return renderProjectCard(item, true); }).join("") +
          "</div>" +
        "</section>"
      );
    }

    if (pinnedIndependent.length) {
      html.push(
        '<section class="section">' +
          '<div class="section-header">' +
            '<a class="section-title-link" href="#proyek">' + escapeHtml(dict.home.independentProjects) + "</a>" +
            '<a class="section-more" href="#proyek">' + escapeHtml(dict.home.seeAll) + " &rarr;</a>" +
          "</div>" +
          '<div class="stack-list">' +
            pinnedIndependent.map(function (item) { return renderProjectCard(item, true); }).join("") +
          "</div>" +
        "</section>"
      );
    }

    if (pinnedHistory.length) {
      html.push(
        '<section class="section">' +
          '<div class="section-header">' +
            '<a class="section-title-link" href="#riwayat">' + escapeHtml(dict.home.pinnedHistory) + "</a>" +
            '<a class="section-more" href="#riwayat">' + escapeHtml(dict.home.seeAll) + " &rarr;</a>" +
          "</div>" +
          '<div class="two-col-grid">' +
            pinnedHistory.map(function (item) { return renderHistoryCard(item, true); }).join("") +
          "</div>" +
        "</section>"
      );
    }

    if (skillGroups.length) {
      html.push(
        '<section class="section">' +
          '<div class="section-header">' +
            '<a class="section-title-link" href="#keahlian">' + escapeHtml(dict.home.coreSkills) + "</a>" +
            '<a class="section-more" href="#keahlian">' + escapeHtml(dict.home.seeDetail) + " &rarr;</a>" +
          "</div>" +
          '<div class="two-col-grid">' +
            skillGroups.map(function (grp) {
              var names = (grp.items || []).map(function (it) { return it.name; }).filter(Boolean);
              return (
                '<a href="#keahlian" class="card card-clickable">' +
                  '<h3 class="card-title">' + escapeHtml(t(grp.name)) + "</h3>" +
                  '<div class="tag-list">' + names.map(function (n) { return '<span class="tag">' + escapeHtml(n) + "</span>"; }).join("") + "</div>" +
                "</a>"
              );
            }).join("") +
          "</div>" +
        "</section>"
      );
    }

    return '<div class="page-container">' + html.join("") + "</div>";
  }

  function renderProjectsPage() {
    var dict = UI[state.lang];
    var items = (DATA.projects || []).filter(isVisible);
    var academic = items.filter(function (p) { return p.group === "academic"; });
    var independent = items.filter(function (p) { return p.group !== "academic"; });
    var sections = [];

    if (academic.length) {
      sections.push(
        '<section class="project-group">' +
          '<h2 class="subsection-title">' + escapeHtml(dict.projects.academicHeading) + "</h2>" +
          '<div class="stack-list">' + academic.map(function (p) { return renderProjectCard(p, false); }).join("") + "</div>" +
        "</section>"
      );
    }
    if (independent.length) {
      sections.push(
        '<section class="project-group">' +
          '<h2 class="subsection-title">' + escapeHtml(dict.projects.independentHeading) + "</h2>" +
          '<div class="stack-list">' + independent.map(function (p) { return renderProjectCard(p, false); }).join("") + "</div>" +
        "</section>"
      );
    }

    var body = sections.length
      ? sections.join("")
      : '<div class="empty-state">' + escapeHtml(dict.labels.emptyList) + "</div>";

    return (
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<h1 class="page-title">' + escapeHtml(dict.pages.proyekTitle) + "</h1>" +
          '<p class="page-subtitle">' + escapeHtml(dict.pages.proyekSub) + "</p>" +
        "</div>" +
        body +
      "</div>"
    );
  }

  function renderHistoryPage() {
    var dict = UI[state.lang];
    var items = (DATA.history || []).filter(isVisible);
    var body = items.length
      ? '<div class="stack-list">' + items.map(function (h) { return renderHistoryCard(h, false); }).join("") + "</div>"
      : '<div class="empty-state">' + escapeHtml(dict.labels.emptyList) + "</div>";

    return (
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<h1 class="page-title">' + escapeHtml(dict.pages.riwayatTitle) + "</h1>" +
          '<p class="page-subtitle">' + escapeHtml(dict.pages.riwayatSub) + "</p>" +
        "</div>" +
        body +
      "</div>"
    );
  }

  function renderCertificationsPage() {
    var dict = UI[state.lang];
    var items = (DATA.certifications || []).filter(isVisible);
    var body = items.length
      ? '<div class="stack-list">' + items.map(function (c) {
          var title = t(c.title);
          var details = t(c.details);
          var credUrl = safeUrl(c.credentialUrl);
          var metaParts = [];
          if (c.issuer) metaParts.push(c.issuer);
          if (c.year) metaParts.push(c.year);

          return (
            '<article class="card">' +
              '<div class="card-top">' +
                '<span class="card-eyebrow">' + escapeHtml(metaParts.join(" · ")) + "</span>" +
              "</div>" +
              '<h2 class="card-title">' + escapeHtml(title) + "</h2>" +
              (credUrl ? '<div class="link-row"><a class="inline-link" href="' + escapeHtml(credUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(dict.actions.credential) + " " + icons("external") + "</a></div>" : "") +
              (details ? '<details class="accordion"><summary><span>' + escapeHtml(dict.actions.detailsOpen) + "</span>" + icons("chevron") + '</summary><div class="accordion-body"><p style="margin:0">' + escapeHtml(details) + "</p></div></details>" : "") +
            "</article>"
          );
        }).join("") + "</div>"
      : '<div class="empty-state">' + escapeHtml(dict.labels.emptyList) + "</div>";

    return (
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<h1 class="page-title">' + escapeHtml(dict.pages.sertifikasiTitle) + "</h1>" +
          '<p class="page-subtitle">' + escapeHtml(dict.pages.sertifikasiSub) + "</p>" +
        "</div>" +
        body +
      "</div>"
    );
  }

  function renderSkillsPage() {
    var dict = UI[state.lang];
    var groups = (DATA.skillGroups || []).filter(isVisible);
    var body = groups.length
      ? '<div class="stack-list">' + groups.map(function (grp) {
          var items = grp.items || [];
          return (
            '<section class="card">' +
              '<h2 class="card-title">' + escapeHtml(t(grp.name)) + "</h2>" +
              '<div class="skill-list">' +
                items.map(function (item) {
                  var ctx = t(item.context);
                  return (
                    '<div class="skill-row">' +
                      '<span class="skill-name">' + escapeHtml(item.name || "") + "</span>" +
                      (ctx ? '<span class="skill-context">' + escapeHtml(ctx) + "</span>" : "") +
                    "</div>"
                  );
                }).join("") +
              "</div>" +
            "</section>"
          );
        }).join("") + "</div>"
      : '<div class="empty-state">' + escapeHtml(dict.labels.emptyList) + "</div>";

    return (
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<h1 class="page-title">' + escapeHtml(dict.pages.keahlianTitle) + "</h1>" +
          '<p class="page-subtitle">' + escapeHtml(dict.pages.keahlianSub) + "</p>" +
        "</div>" +
        body +
      "</div>"
    );
  }

  function renderContactPage() {
    var dict = UI[state.lang];
    var contacts = DATA.contacts || {};
    var p = DATA.profile || {};
    var cards = [];

    var cvUrl = safeUrl(p.cv && p.cv.url);
    if (cvUrl) {
      var updated = t(p.cv && p.cv.updatedLabel);
      var fname = escapeHtml((p.cv && p.cv.filename) || "CV.pdf");
      cards.push(
        '<div class="card contact-item">' +
          '<div class="contact-info">' +
            '<span class="contact-label">' + escapeHtml(dict.labels.cvLabel) + "</span>" +
            '<span class="contact-value">' + fname + (updated ? " (" + escapeHtml(updated) + ")" : "") + "</span>" +
          "</div>" +
          '<a class="btn btn-primary" href="' + escapeHtml(cvUrl) + '" download="' + fname + '" target="_blank" rel="noopener noreferrer">' + icons("download") + "<span>" + escapeHtml(dict.actions.downloadCv) + "</span></a>" +
        "</div>"
      );
    }

    var email = String(contacts.email || "").trim();
    if (email) {
      cards.push(
        '<div class="card contact-item">' +
          '<div class="contact-info">' +
            '<span class="contact-label">' + escapeHtml(dict.labels.emailLabel) + "</span>" +
            '<span class="contact-value">' + escapeHtml(email) + "</span>" +
          "</div>" +
          '<button type="button" class="btn" data-copy-email="' + escapeHtml(email) + '">' + icons("copy") + "<span>" + escapeHtml(dict.actions.copyEmail) + "</span></button>" +
        "</div>"
      );
    }

    var waUrl = buildWhatsAppUrl();
    if (waUrl) {
      var digits = String(contacts.whatsapp || "").replace(/\D/g, "");
      cards.push(
        '<div class="card contact-item">' +
          '<div class="contact-info">' +
            '<span class="contact-label">' + escapeHtml(dict.labels.whatsappLabel) + "</span>" +
            '<span class="contact-value">+' + escapeHtml(digits) + "</span>" +
          "</div>" +
          '<a class="btn" href="' + escapeHtml(waUrl) + '" target="_blank" rel="noopener noreferrer">' + icons("whatsapp") + "<span>" + escapeHtml(dict.actions.whatsapp) + "</span></a>" +
        "</div>"
      );
    }

    var github = safeUrl(contacts.github);
    if (github) {
      cards.push(
        '<div class="card contact-item">' +
          '<div class="contact-info">' +
            '<span class="contact-label">GitHub</span>' +
            '<span class="contact-value">' + escapeHtml(github) + "</span>" +
          "</div>" +
          '<a class="btn" href="' + escapeHtml(github) + '" target="_blank" rel="noopener noreferrer">' + icons("external") + "<span>" + escapeHtml(dict.actions.openLink) + "</span></a>" +
        "</div>"
      );
    }

    var linkedin = safeUrl(contacts.linkedin);
    if (linkedin) {
      cards.push(
        '<div class="card contact-item">' +
          '<div class="contact-info">' +
            '<span class="contact-label">LinkedIn</span>' +
            '<span class="contact-value">' + escapeHtml(linkedin) + "</span>" +
          "</div>" +
          '<a class="btn" href="' + escapeHtml(linkedin) + '" target="_blank" rel="noopener noreferrer">' + icons("external") + "<span>" + escapeHtml(dict.actions.openLink) + "</span></a>" +
        "</div>"
      );
    }

    return (
      '<div class="page-container">' +
        '<div class="page-header">' +
          '<h1 class="page-title">' + escapeHtml(dict.pages.kontakTitle) + "</h1>" +
          '<p class="page-subtitle">' + escapeHtml(dict.pages.kontakSub) + "</p>" +
        "</div>" +
        (cards.length ? '<div class="stack-list">' + cards.join("") + "</div>" : '<div class="empty-state">' + escapeHtml(dict.labels.emptyList) + "</div>") +
      "</div>"
    );
  }

  function renderSidebar() {
    var dict = UI[state.lang];
    var p = DATA.profile || {};
    var contacts = DATA.contacts || {};

    var idEl = document.getElementById("sidebar-identity");
    if (idEl) {
      idEl.innerHTML =
        renderAvatar("sidebar-avatar") +
        '<div style="min-width:0">' +
          '<p class="sidebar-name">' + escapeHtml(p.name || "") + "</p>" +
          '<p class="sidebar-role">' + escapeHtml(t(p.domicile) || "") + "</p>" +
        "</div>";
      attachAvatarFallbacks(idEl);
    }

    var navEl = document.getElementById("sidebar-nav");
    if (navEl) {
      var activeRoutes = getActiveRoutes();
      navEl.innerHTML = activeRoutes.map(function (route) {
        var current = state.route === route ? ' aria-current="page"' : "";
        return (
          '<a class="nav-item" href="#' + route + '"' + current + ">" +
            icons(route) +
            "<span>" + escapeHtml(dict.nav[route]) + "</span>" +
          "</a>"
        );
      }).join("");
    }

    var quickEl = document.getElementById("sidebar-quick-links");
    if (quickEl) {
      var links = [];
      var gh = safeUrl(contacts.github);
      var li = safeUrl(contacts.linkedin);
      if (gh) links.push('<a class="sidebar-ext-link" href="' + escapeHtml(gh) + '" target="_blank" rel="noopener noreferrer">GitHub ' + icons("external") + "</a>");
      if (li) links.push('<a class="sidebar-ext-link" href="' + escapeHtml(li) + '" target="_blank" rel="noopener noreferrer">LinkedIn ' + icons("external") + "</a>");
      quickEl.innerHTML = links.join("");
    }

    var mobileBrand = document.getElementById("mobile-brand-name");
    if (mobileBrand) mobileBrand.textContent = p.name || "Portofolio";

    syncControlsUI();
  }

  function syncControlsUI() {
    var dict = UI[state.lang].actions;
    document.documentElement.lang = state.lang;

    var langBtns = document.querySelectorAll("[data-lang-btn]");
    for (var i = 0; i < langBtns.length; i++) {
      var b = langBtns[i];
      var active = b.getAttribute("data-lang-btn") === state.lang;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    }

    var mobileLang = document.getElementById("mobile-lang-toggle");
    if (mobileLang) mobileLang.textContent = state.lang.toUpperCase();

    var isDark = state.theme === "dark";
    var themeIcon = isDark ? icons("sun") : icons("moon");
    var themeLabel = isDark ? dict.themeToLight : dict.themeToDark;

    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.innerHTML = themeIcon + "<span>" + escapeHtml(themeLabel) + "</span>";
      themeBtn.setAttribute("aria-label", themeLabel);
    }

    var mobileTheme = document.getElementById("mobile-theme-toggle");
    if (mobileTheme) {
      mobileTheme.innerHTML = themeIcon;
      mobileTheme.setAttribute("aria-label", themeLabel);
    }

    var bttLabel = document.getElementById("back-to-top-label");
    var bttBtn = document.getElementById("back-to-top");
    if (bttLabel) bttLabel.textContent = dict.backToTop;
    if (bttBtn) bttBtn.setAttribute("aria-label", dict.backToTop);
  }

  function syncMeta() {
    var siteTitle = t(DATA.meta && DATA.meta.siteTitle) || (DATA.profile && DATA.profile.name) || "Portofolio";
    var navTitle = UI[state.lang].nav[state.route];
    document.title = state.route === "beranda" ? siteTitle : navTitle + " — " + siteTitle;

    var desc = t(DATA.meta && DATA.meta.ogSummary);
    var descEl = document.querySelector('meta[name="description"]');
    if (descEl && desc) descEl.setAttribute("content", desc);
  }

  function renderPage() {
    var main = document.getElementById("app-main");
    if (!main) return;
    var html = "";
    switch (state.route) {
      case "proyek": html = renderProjectsPage(); break;
      case "riwayat": html = renderHistoryPage(); break;
      case "sertifikasi": html = renderCertificationsPage(); break;
      case "keahlian": html = renderSkillsPage(); break;
      case "kontak": html = renderContactPage(); break;
      default: html = renderHome(); break;
    }
    main.innerHTML = html;
    attachAvatarFallbacks(main);
    renderSidebar();
    syncMeta();
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("is-visible");
    }, 2400);
  }

  function copyEmail(email) {
    var dict = UI[state.lang].actions;
    function fallbackCopy() {
      try {
        var ta = document.createElement("textarea");
        ta.value = email;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        showToast(ok ? dict.copied + ": " + email : dict.copyFail + email);
      } catch (e) {
        showToast(dict.copyFail + email);
      }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(function () {
        showToast(dict.copied + ": " + email);
      }, fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  function setDrawerOpen(open) {
    var sidebar = document.getElementById("sidebar");
    var backdrop = document.getElementById("sidebar-backdrop");
    var toggle = document.getElementById("menu-toggle");
    if (!sidebar || !backdrop || !toggle) return;
    sidebar.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? UI[state.lang].actions.menuClose : UI[state.lang].actions.menuOpen);
  }

  function setLanguage(lang) {
    if (lang !== "id" && lang !== "en") return;
    state.lang = lang;
    try { localStorage.setItem("portfolio_lang", lang); } catch (e) {}
    renderPage();
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    try { localStorage.setItem("portfolio_theme", state.theme); } catch (e) {}
    syncControlsUI();
  }

  function bindEvents() {
    window.addEventListener("hashchange", function () {
      state.route = resolveRouteFromHash();
      setDrawerOpen(false);
      renderPage();
      window.scrollTo({ top: 0, behavior: "auto" });
    });

    document.addEventListener("click", function (e) {
      var copyBtn = e.target.closest("[data-copy-email]");
      if (copyBtn) {
        copyEmail(copyBtn.getAttribute("data-copy-email"));
        return;
      }

      var langBtn = e.target.closest("[data-lang-btn]");
      if (langBtn) {
        setLanguage(langBtn.getAttribute("data-lang-btn"));
        return;
      }

      var navLink = e.target.closest(".sidebar-nav .nav-item");
      if (navLink) {
        setDrawerOpen(false);
      }
    });

    var mobileLang = document.getElementById("mobile-lang-toggle");
    if (mobileLang) {
      mobileLang.addEventListener("click", function () {
        setLanguage(state.lang === "id" ? "en" : "id");
      });
    }

    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    var mobileTheme = document.getElementById("mobile-theme-toggle");
    if (mobileTheme) mobileTheme.addEventListener("click", toggleTheme);

    var menuToggle = document.getElementById("menu-toggle");
    if (menuToggle) {
      menuToggle.addEventListener("click", function () {
        var sidebar = document.getElementById("sidebar");
        setDrawerOpen(!(sidebar && sidebar.classList.contains("is-open")));
      });
    }

    var sidebarClose = document.getElementById("sidebar-close");
    if (sidebarClose) {
      sidebarClose.addEventListener("click", function () { setDrawerOpen(false); });
    }

    var backdrop = document.getElementById("sidebar-backdrop");
    if (backdrop) {
      backdrop.addEventListener("click", function () { setDrawerOpen(false); });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setDrawerOpen(false);
    });

    var btt = document.getElementById("back-to-top");
    if (btt) {
      btt.hidden = false;
      var onScroll = function () {
        btt.classList.toggle("is-visible", window.scrollY > 280);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();

      btt.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  bindEvents();
  renderPage();
})();
