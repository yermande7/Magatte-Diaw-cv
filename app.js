(function () {
  "use strict";

  const STORAGE_KEYS = {
    THEME: "cv_monograph_theme_v1",
    IDENTITY: "cv_monograph_identity_v2"
  };

  const data = window.CV_DATA;
  if (!data) return;

  /* ========================================================================
     UTILITAIRES DOM
     ======================================================================== */

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function computeMonogram(fullName, fallback) {
    const cleaned = (fullName || "").trim();
    if (!cleaned) return fallback;
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  /* ========================================================================
     GESTION DE L'IDENTITÉ (DONNÉES + LOCALSTORAGE)
     ======================================================================== */

  function loadIdentity() {
    const base = { ...data.identity };
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.IDENTITY);
      if (saved) {
        const parsed = JSON.parse(saved);
        Object.keys(parsed).forEach((key) => {
          if (typeof parsed[key] === "string" && parsed[key].trim() !== "") {
            base[key] = parsed[key];
          }
        });
        return base;
      }
    } catch (_) {
      // Ignorer si localStorage est indisponible
    }
    return base;
  }

  function saveIdentity(identity) {
    try {
      localStorage.setItem(STORAGE_KEYS.IDENTITY, JSON.stringify(identity));
    } catch (_) {
      // Ignorer
    }
  }

  function renderIdentity(identity) {
    const displayName = (identity.fullName || "").trim() || identity.fallbackName;
    const monogram = computeMonogram(identity.fullName, identity.monogram);
    const roleTitle = (identity.roleTitle || "").trim() || data.identity.roleTitle;
    const location = (identity.location || "").trim() || data.identity.location;

    document.title = (identity.fullName || "").trim()
      ? `${displayName} — CV Finance, Comptabilité & Gestion`
      : "CV — Finance, Comptabilité & Gestion de Projet";

    const setText = (id, value) => {
      const node = document.getElementById(id);
      if (node) node.textContent = value;
    };

    setText("brandMonogram", monogram);
    setText("headerName", displayName);
    setText("headerRole", roleTitle);
    setText("heroCandidateName", displayName);
    setText("heroRoleTitle", roleTitle);
    setText("heroLocation", location);
    setText("heroBadge", identity.availabilityBadge || data.identity.availabilityBadge);
    setText("heroEyebrow", data.hero.eyebrow);
    setText("heroSummary", data.hero.summary);

    setText("printName", displayName);
    setText("printRole", roleTitle);
    setText("printSummary", data.hero.summary);
    setText("portraitCardName", displayName.toUpperCase());

    const portraitSrc = (identity.portrait || "").trim() || data.identity.portrait;
    if (portraitSrc) {
      const heroPortrait = document.getElementById("heroPortrait");
      const printPortrait = document.getElementById("printPortrait");
      if (heroPortrait) {
        heroPortrait.src = portraitSrc;
        heroPortrait.alt = `Portrait professionnel de ${displayName}`;
      }
      if (printPortrait) {
        printPortrait.src = portraitSrc;
        printPortrait.alt = `Portrait de ${displayName}`;
      }
    }

    setText("footerName", displayName);
    setText("footerLocation", location);

    // Contacts Hero
    const heroContacts = document.getElementById("heroContactsContainer");
    if (heroContacts) {
      heroContacts.innerHTML = "";
      const hasAnyContact = Boolean(
        (identity.email || "").trim() ||
          (identity.phone || "").trim() ||
          (identity.linkedin || "").trim()
      );

      if (identity.email && identity.email.trim()) {
        const mailLink = el("a", "", identity.email.trim());
        mailLink.href = `mailto:${identity.email.trim()}`;
        heroContacts.appendChild(mailLink);
      }
      if (identity.phone && identity.phone.trim()) {
        const telLink = el("a", "", identity.phone.trim());
        telLink.href = `tel:${identity.phone.trim().replace(/\s+/g, "")}`;
        heroContacts.appendChild(telLink);
      }
      if (identity.linkedin && identity.linkedin.trim()) {
        const liLink = el("a", "", "LinkedIn ↗");
        liLink.href = identity.linkedin.trim();
        liLink.target = "_blank";
        liLink.rel = "noopener noreferrer";
        heroContacts.appendChild(liLink);
      }

      if (!hasAnyContact) {
        const editTrigger = el("button", "link-subtle", "+ Ajouter email / téléphone");
        editTrigger.type = "button";
        editTrigger.addEventListener("click", openDrawer);
        heroContacts.appendChild(editTrigger);
      }
    }

    // Contacts Footer
    const footerEmail = document.getElementById("footerEmail");
    const footerPhone = document.getElementById("footerPhone");
    const footerLinkedin = document.getElementById("footerLinkedin");

    if (footerEmail) {
      footerEmail.innerHTML = "";
      const emailVal = (identity.email || "").trim();
      if (emailVal) {
        const a = el("a", "", emailVal);
        a.href = `mailto:${emailVal}`;
        footerEmail.appendChild(a);
      } else {
        footerEmail.textContent = "À renseigner dans Identité";
      }
    }

    if (footerPhone) {
      footerPhone.innerHTML = "";
      const phoneVal = (identity.phone || "").trim();
      if (phoneVal) {
        const a = el("a", "", phoneVal);
        a.href = `tel:${phoneVal.replace(/\s+/g, "")}`;
        footerPhone.appendChild(a);
      } else {
        footerPhone.textContent = "À renseigner dans Identité";
      }
    }

    if (footerLinkedin) {
      footerLinkedin.innerHTML = "";
      const liVal = (identity.linkedin || "").trim();
      if (liVal) {
        const a = el("a", "", "Profil LinkedIn ↗");
        a.href = liVal;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        footerLinkedin.appendChild(a);
      } else {
        footerLinkedin.textContent = "Non renseigné";
      }
    }

    // Contacts Print
    const printContactList = document.getElementById("printContactList");
    if (printContactList) {
      printContactList.innerHTML = "";
      printContactList.appendChild(el("span", "", location));
      if (identity.email && identity.email.trim()) {
        printContactList.appendChild(el("span", "", identity.email.trim()));
      }
      if (identity.phone && identity.phone.trim()) {
        printContactList.appendChild(el("span", "", identity.phone.trim()));
      }
      if (identity.linkedin && identity.linkedin.trim()) {
        printContactList.appendChild(el("span", "", identity.linkedin.trim()));
      }
    }
  }

  /* ========================================================================
     RENDU DES SECTIONS DU CV
     ======================================================================== */

  function renderHighlights() {
    const container = document.getElementById("heroHighlights");
    if (!container) return;
    container.innerHTML = "";

    data.hero.highlights.forEach((item) => {
      const row = el("div", "ledger-row");
      const idx = el("span", "ledger-row__idx", item.index);
      const body = el("div");
      body.appendChild(el("span", "ledger-row__label", item.label));
      body.appendChild(el("span", "ledger-row__value", item.value));
      body.appendChild(el("span", "ledger-row__meta", item.meta));
      row.appendChild(idx);
      row.appendChild(body);
      container.appendChild(row);
    });
  }

  function renderExperiences() {
    const container = document.getElementById("experienceList");
    if (!container) return;
    container.innerHTML = "";

    data.experiences.forEach((exp, idx) => {
      const card = el("article", "experience-card reveal-up");
      card.dataset.company = exp.company;
      card.dataset.period = exp.period;
      if (idx === 0) card.classList.add("is-current-in-view");

      const top = el("div", "experience-card__top");
      const idGroup = el("div", "experience-card__id-group");
      idGroup.appendChild(el("span", "experience-card__index", exp.index));
      idGroup.appendChild(el("h3", "experience-card__role", exp.role));
      top.appendChild(idGroup);
      top.appendChild(el("span", "experience-card__period", exp.period));

      const orgRow = el("div", "experience-card__org-row");
      orgRow.appendChild(el("span", "experience-card__company", exp.company));
      orgRow.appendChild(el("span", "experience-card__type", exp.type));

      const summary = el("p", "experience-card__summary", exp.summary);

      const tasksList = el("ul", "experience-tasks");
      exp.tasks.forEach((task) => {
        tasksList.appendChild(el("li", "", task));
      });

      const tagsRow = el("div", "tag-row");
      exp.tags.forEach((tag) => {
        tagsRow.appendChild(el("span", "tag-chip", tag));
      });

      card.appendChild(top);
      card.appendChild(orgRow);
      card.appendChild(summary);
      card.appendChild(tasksList);
      card.appendChild(tagsRow);
      container.appendChild(card);
    });
  }

  function renderEducation() {
    const container = document.getElementById("educationGrid");
    if (!container) return;
    container.innerHTML = "";

    data.education.forEach((edu, i) => {
      const card = el("article", "edu-card reveal-up");
      card.dataset.delay = String(i + 1);

      const topBlock = el("div");
      const head = el("div", "edu-card__top");
      head.appendChild(el("span", "edu-card__letter", edu.index));
      head.appendChild(el("span", "mono-meta", edu.period));

      topBlock.appendChild(head);
      topBlock.appendChild(el("h3", "edu-card__title", edu.title));
      topBlock.appendChild(el("p", "edu-card__institution", edu.institution));
      topBlock.appendChild(el("p", "edu-card__desc", edu.description));

      const focus = el("div", "edu-card__focus", edu.focus);

      card.appendChild(topBlock);
      card.appendChild(focus);
      container.appendChild(card);
    });
  }

  function renderSkills() {
    const container = document.getElementById("skillsMatrix");
    if (!container) return;
    container.innerHTML = "";

    data.skills.forEach((group, i) => {
      const pillar = el("article", "skill-pillar reveal-up");
      pillar.dataset.category = group.category;
      pillar.dataset.delay = String((i % 2) + 1);

      const head = el("div", "skill-pillar__head");
      head.appendChild(el("h3", "skill-pillar__title", group.categoryLabel));
      head.appendChild(el("span", "mono-meta", group.code));

      const list = el("ul");
      group.items.forEach((item) => {
        const li = el("li", "skill-item");
        li.appendChild(el("span", "skill-item__name", item.name));
        li.appendChild(el("span", "skill-item__detail", item.detail));
        list.appendChild(li);
      });

      pillar.appendChild(head);
      pillar.appendChild(list);
      container.appendChild(pillar);
    });
  }

  function renderProfileTriptych() {
    const langList = document.getElementById("languageList");
    if (langList) {
      langList.innerHTML = "";
      data.languages.forEach((lang) => {
        const li = el("li", "language-item");
        const top = el("div", "language-item__top");
        top.appendChild(el("span", "language-item__name", lang.name));

        const pips = el("div", "language-pips");
        pips.setAttribute("aria-label", `${lang.name} : ${lang.level}`);
        for (let i = 1; i <= 4; i += 1) {
          const pip = el("span", i <= lang.levelBars ? "pip is-filled" : "pip");
          pips.appendChild(pip);
        }
        top.appendChild(pips);

        const meta = el("div", "language-item__meta");
        meta.appendChild(el("span", "", lang.note));
        meta.appendChild(el("span", "mono-meta", lang.level));

        li.appendChild(top);
        li.appendChild(meta);
        langList.appendChild(li);
      });
    }

    const qualitiesList = document.getElementById("qualitiesList");
    if (qualitiesList) {
      qualitiesList.innerHTML = "";
      data.qualities.forEach((q) => {
        qualitiesList.appendChild(el("li", "quality-pill", q));
      });
    }

    const interestsList = document.getElementById("interestsList");
    if (interestsList) {
      interestsList.innerHTML = "";
      data.interests.forEach((interest) => {
        const li = el("li", "interest-row");
        li.appendChild(el("span", "interest-row__title", interest.title));
        li.appendChild(el("span", "interest-row__detail", interest.detail));
        interestsList.appendChild(li);
      });
    }
  }

  /* ========================================================================
     CHORÉGRAPHIE DE SCROLL & TRACKING DE SECTION
     ======================================================================== */

  function initScrollChoreography() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Révélation immédiate du hero
    requestAnimationFrame(() => {
      document.querySelectorAll(".hero .line-reveal, .hero .reveal-up").forEach((node) => {
        node.classList.add("is-visible");
      });
    });

    // Révélation au scroll pour les autres éléments
    const revealTargets = document.querySelectorAll("main .section .reveal-up");
    if (prefersReduced || !("IntersectionObserver" in window)) {
      revealTargets.forEach((node) => node.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.04, rootMargin: "0px 0px -24px 0px" }
      );
      revealTargets.forEach((node) => revealObserver.observe(node));
    }

    // Barre de progression architecturale (RAF throttled)
    const progressBar = document.getElementById("scrollProgressBar");
    let ticking = false;

    function updateScrollProgress() {
      ticking = false;
      if (!progressBar) return;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(updateScrollProgress);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateScrollProgress();

    // Suivi du chapitre actif dans le rail d'expérience
    const expCards = document.querySelectorAll(".experience-card");
    const activeCompany = document.getElementById("activeRoleCompany");
    const activePeriod = document.getElementById("activeRolePeriod");

    if (expCards.length && "IntersectionObserver" in window) {
      const expObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              expCards.forEach((c) => c.classList.remove("is-current-in-view"));
              entry.target.classList.add("is-current-in-view");
              if (activeCompany) activeCompany.textContent = entry.target.dataset.company || "";
              if (activePeriod) activePeriod.textContent = entry.target.dataset.period || "";
            }
          });
        },
        { rootMargin: "-30% 0px -45% 0px", threshold: 0.1 }
      );
      expCards.forEach((card) => expObserver.observe(card));
    }

    // Navigation active
    const navLinks = document.querySelectorAll(".site-nav__link");
    const sections = document.querySelectorAll("[data-observe-section]");
    if (sections.length && "IntersectionObserver" in window) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("data-observe-section");
              navLinks.forEach((link) => {
                link.classList.toggle("is-active", link.dataset.section === id);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }
  }

  /* ========================================================================
     FILTRE DE COMPÉTENCES & NAVIGATION CLAVIER
     ======================================================================== */

  function initSkillFilters() {
    const tabs = Array.from(document.querySelectorAll(".filter-tab"));
    const pillars = Array.from(document.querySelectorAll(".skill-pillar"));
    if (!tabs.length) return;

    function applyFilter(filterKey) {
      tabs.forEach((tab) => {
        const active = tab.dataset.filter === filterKey;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
      });

      pillars.forEach((pillar) => {
        const match = filterKey === "all" || pillar.dataset.category === filterKey;
        pillar.classList.toggle("is-hidden", !match);
      });
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => applyFilter(tab.dataset.filter));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          const next = tabs[(index + 1) % tabs.length];
          next.focus();
          applyFilter(next.dataset.filter);
        } else if (e.key === "ArrowLeft") {
          const prev = tabs[(index - 1 + tabs.length) % tabs.length];
          prev.focus();
          applyFilter(prev.dataset.filter);
        }
      });
    });
  }

  /* ========================================================================
     THÈME JOUR / NUIT
     ======================================================================== */

  function initTheme() {
    const root = document.documentElement;
    const toggleBtn = document.getElementById("themeToggleBtn");

    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      if (saved === "dark" || saved === "light") {
        root.setAttribute("data-theme", saved);
      }
    } catch (_) {
      // Ignorer
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try {
          localStorage.setItem(STORAGE_KEYS.THEME, next);
        } catch (_) {
          // Ignorer
        }
      });
    }
  }

  /* ========================================================================
     TIROIR DE PERSONNALISATION DE L'IDENTITÉ
     ======================================================================== */

  const drawer = document.getElementById("identityDrawer");
  const backdrop = document.getElementById("identityDrawerBackdrop");
  const form = document.getElementById("identityForm");

  function openDrawer() {
    if (!drawer || !backdrop) return;
    const current = loadIdentity();
    if (form) {
      form.fullName.value = current.fullName || "";
      form.roleTitle.value = current.roleTitle || "";
      form.location.value = current.location || "";
      form.email.value = current.email || "";
      form.phone.value = current.phone || "";
      form.linkedin.value = current.linkedin || "";
    }
    backdrop.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    const firstInput = document.getElementById("inputFullName");
    if (firstInput) firstInput.focus();
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.hidden = true;
    backdrop.hidden = true;
    document.body.style.overflow = "";
  }

  function initDrawer() {
    const openBtn = document.getElementById("openIdentityDrawerBtn");
    const footerEditBtn = document.getElementById("footerEditIdentityBtn");
    const closeBtn = document.getElementById("closeDrawerBtn");
    const resetBtn = document.getElementById("resetIdentityBtn");

    if (openBtn) openBtn.addEventListener("click", openDrawer);
    if (footerEditBtn) footerEditBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer && !drawer.hidden) {
        closeDrawer();
      }
    });

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const updated = {
          ...loadIdentity(),
          fullName: form.fullName.value.trim() || data.identity.fullName,
          roleTitle: form.roleTitle.value.trim() || data.identity.roleTitle,
          location: form.location.value.trim() || data.identity.location,
          email: form.email.value.trim(),
          phone: form.phone.value.trim(),
          linkedin: form.linkedin.value.trim()
        };
        saveIdentity(updated);
        renderIdentity(updated);
        closeDrawer();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        try {
          localStorage.removeItem(STORAGE_KEYS.IDENTITY);
        } catch (_) {
          // Ignorer
        }
        const resetData = { ...data.identity };
        renderIdentity(resetData);
        if (form) {
          form.fullName.value = resetData.fullName || "";
          form.roleTitle.value = resetData.roleTitle;
          form.location.value = resetData.location;
          form.email.value = "";
          form.phone.value = "";
          form.linkedin.value = "";
        }
      });
    }
  }

  /* ========================================================================
     EXPORT PDF / IMPRESSION
     ======================================================================== */

  function initPrintButtons() {
    const printBtn = document.getElementById("printCvBtn");
    const footerPrintBtn = document.getElementById("footerPrintBtn");
    const triggerPrint = () => window.print();
    if (printBtn) printBtn.addEventListener("click", triggerPrint);
    if (footerPrintBtn) footerPrintBtn.addEventListener("click", triggerPrint);
  }

  /* ========================================================================
     INITIALISATION
     ======================================================================== */

  function init() {
    initTheme();
    renderHighlights();
    renderExperiences();
    renderEducation();
    renderSkills();
    renderProfileTriptych();
    renderIdentity(loadIdentity());
    initSkillFilters();
    initDrawer();
    initPrintButtons();
    initScrollChoreography();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
