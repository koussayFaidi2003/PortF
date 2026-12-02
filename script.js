const GITHUB_ICON = `
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
`;

const PDF_ICON = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
    <line x1="16" y1="13" x2="8" y2="13"></line>
    <line x1="16" y1="17" x2="8" y2="17"></line>
  </svg>
`;

const I18N = {
  fr: {
    pageTitle: "Faidi Koussay — Élève-ingénieur en informatique | ERP, BI & Data",
    "nav.home": "Accueil",
    "nav.profile": "Profil",
    "nav.experiences": "Expériences",
    "nav.projects": "Projets",
    "nav.skills": "Compétences",
    "nav.certifications": "Certifications",
    "nav.contact": "Contact",
    "nav.cta": "Me contacter",
    "hero.badge": "Élève-ingénieur en informatique · ESPRIT (ERP & BI)",
    "hero.subtitle": "Spécialisé en <strong>ERP, Business Intelligence &amp; Data Management</strong>. Je conçois des architectures ETL, Data Warehouses, tableaux de bord décisionnels et solutions IA pour transformer les données en leviers stratégiques.",
    "hero.location": "Ben Arous, Tunisie",
    "hero.ctaProjects": "Découvrir mes projets",
    "hero.ctaExp": "Parcours & Expériences",
    "card.role": "Élève-ingénieur · ERP, BI & Data",
    "card.loc": "ESPRIT · Ben Arous, Tunisie",
    "kpi.specialtyLabel": "Spécialité",
    "kpi.specialtySub": "ESPRIT (2022–Présent)",
    "kpi.goalLabel": "Objectif",
    "kpi.goalValue": "Data Mgmt",
    "kpi.goalSub": "Ingénierie & Analyse",
    "kpi.expLabel": "Expérience Clé",
    "kpi.expSub": "BI, ETL & Réseau",
    "kpi.awardsLabel": "Distinctions",
    "kpi.awardsValue": "3 Distinctions",
    "kpi.awardsSub": "Maratech, Agentic & Bal",
    "profile.eyebrow": "À propos",
    "profile.title": "Profil & Formation",
    "profile.bioTitle": "Business Intelligence, Data Engineering & Data Science",
    "profile.bioP1": "Étudiant en cycle ingénieur en informatique, spécialité <strong>ERP-BI</strong> à <strong>ESPRIT</strong>, passionné par la <strong>Business Intelligence, le Data Engineering et la Data Science</strong>. J’ai développé des compétences en conception de solutions décisionnelles, intégration et traitement des données (ETL), modélisation de Data Warehouses et développement de modèles de Machine Learning.",
    "profile.bioP2": "Mes expériences chez <strong>Attijari Bank</strong> m’ont permis de mettre en pratique ces compétences à travers des projets concrets alliant infrastructure informatique, automatisation et analyse de données. Curieux, rigoureux et doté d’un bon esprit d’équipe, je souhaite approfondir mon expertise dans la conception de solutions intelligentes et orientées données.",
    "edu.title": "Formation",
    "edu.item1Date": "2022 – Présent",
    "edu.item1Title": "Cycle ingénieur en informatique – Option ERP-BI",
    "edu.item1Desc": "ESPRIT — École Supérieure Privée d’Ingénierie et de Technologies",
    "edu.item2Title": "Baccalauréat en mathématiques",
    "edu.item2Desc": "Formation scientifique fondamentale",
    "lang.title": "Langues",
    "lang.ar": "Arabe",
    "lang.arLevel": "Langue maternelle",
    "lang.fr": "Français",
    "lang.en": "Anglais",
    "lang.de": "Allemand",
    "lang.pdfBtn": "Attestation PDF",
    "lang.frPdfTitle": "Attestation TCF — Français B2",
    "lang.enPdfTitle": "Attestation Anglais B2",
    "exp.eyebrow": "Parcours",
    "exp.title": "Expériences Professionnelles",
    "awards.eyebrow": "Reconnaissance & Leadership",
    "awards.title": "Distinctions & Engagement Associatif",
    "awards.tiliBadge": "1er Prix · Maratech Hackathon",
    "awards.tiliTitle": "Projet gagnant — Plateforme de gestion interne TILI",
    "awards.tiliDesc": "Conception en 42 heures en équipe d’une plateforme web intelligente pour le Tunisia Inclusive Labor Institute (TILI) : gestion documentaire, suivi des projets et des tâches, gestion des réunions, gestion des rôles, historique des versions, tableau de bord et traçabilité.",
    "awards.tiliExtra": "Accessibilité avancée : navigation par gestes, assistant vocal multilingue et chatbot basé sur l’IA.",
    "awards.tiliTagAi": "API d’IA",
    "awards.tiliTagVoice": "Reconnaissance vocale & gestuelle",
    "awards.dalilaBadge": "TOP 6 · Agentic Hackathon ESPRIT",
    "awards.dalilaTitle": "Dalila — Agent IA de l'Agence Foncière Industrielle (AFI)",
    "awards.dalilaDesc": "Agent IA multilingue au service des investisseurs (8 langues dont le tunisien en lettres arabes et arabizi, français, anglais, arabe standard, algérien, libyen, allemand, turc), à l'écrit comme à la voix (Whisper STT, gTTS, Web Speech API). Il recherche et compare les lots industriels, oriente vers les 8 services de l'AFI, prépare les demandes d'acquisition et apprend de manière autonome sous contrôle.",
    "awards.dalilaExtra": "Zéro hallucination : tous les prix, superficies et disponibilités proviennent directement de la base AFI (SQLite, ontologie OWL 2 / RDF / SPARQL, recherche sémantique) avec carte interactive Leaflet (50 zones, contours KML, recherche par rayon) et intégration API HTTP Laravel.",
    "awards.dalilaTagLaravel": "API Laravel",
    "awards.balBadge": "Sélection Officielle",
    "awards.balTitle": "Bal de Projet d’ESPRIT",
    "awards.balDesc": "Sélectionné en reconnaissance de la qualité technique et du caractère innovant du projet.",
    "assoc.title": "Engagement associatif",
    "assoc.date1": "2025 – Présent",
    "assoc.role1": "Responsable du département projets",
    "assoc.role2": "Responsable communication",
    "assoc.role3": "Assistant à l’organisation des événements",
    "projects.eyebrow": "Réalisations",
    "projects.title": "Projets Académiques & Techniques",
    "filter.all": "Tous",
    "filter.bi": "BI & Data",
    "filter.ai": "IA & ML",
    "filter.web": "Web & Mobile",
    "filter.sys": "Systèmes & Desktop",
    "skills.eyebrow": "Stack Technique",
    "skills.title": "Compétences Techniques",
    "certs.eyebrow": "Accréditations",
    "certs.title": "Certifications",
    "contact.eyebrow": "Travaillons ensemble",
    "contact.title": "Contactez-moi",
    "contact.desc": "À la recherche d’opportunités en <strong>Data Management, Business Intelligence, Data Engineering</strong> ou d’un stage/projet innovant.",
    "contact.emailLabel": "Email",
    "contact.phoneLabel": "Téléphone",
    "contact.locLabel": "Localisation",
    "form.name": "Nom complet",
    "form.namePh": "Votre nom",
    "form.email": "Email",
    "form.emailPh": "vous@exemple.com",
    "form.message": "Message",
    "form.messagePh": "Votre message...",
    "form.submit": "Envoyer via client mail",
    "footer.copy": "Faidi Koussay — Élève-ingénieur en informatique (ERP & BI).",
    "footer.top": "Haut de page ↑",
    "modal.open": "Ouvrir / Télécharger",
    "common.viewGithub": "Voir sur GitHub",
    "common.viewReportPdf": "Voir le rapport (PDF)",
    "common.viewCertPdf": "Voir le certificat (PDF)",
    "common.viewBadge": "Voir le badge ↗",
    "common.linkPlaceholder": "Lien à configurer",
    "common.copy": "Copier",
    "common.copied": "Copié :",
    "common.copyFail": "Impossible de copier automatiquement.",
    "common.issued": "Obtenue :",
    "common.openingMail": "Ouverture de votre client mail...",
    "common.mailSubject": "[Portfolio] Message de"
  },
  en: {
    pageTitle: "Faidi Koussay — Computer Engineering Student | ERP, BI & Data",
    "nav.home": "Home",
    "nav.profile": "Profile",
    "nav.experiences": "Experience",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.certifications": "Certifications",
    "nav.contact": "Contact",
    "nav.cta": "Contact me",
    "hero.badge": "Computer Engineering Student · ESPRIT (ERP & BI)",
    "hero.subtitle": "Specialized in <strong>ERP, Business Intelligence &amp; Data Management</strong>. I design ETL pipelines, Data Warehouses, decision-support dashboards, and AI solutions to turn raw data into strategic value.",
    "hero.location": "Ben Arous, Tunisia",
    "hero.ctaProjects": "Explore my projects",
    "hero.ctaExp": "Background & Experience",
    "card.role": "Engineering Student · ERP, BI & Data",
    "card.loc": "ESPRIT · Ben Arous, Tunisia",
    "kpi.specialtyLabel": "Specialty",
    "kpi.specialtySub": "ESPRIT (2022–Present)",
    "kpi.goalLabel": "Focus",
    "kpi.goalValue": "Data Mgmt",
    "kpi.goalSub": "Engineering & Analytics",
    "kpi.expLabel": "Key Experience",
    "kpi.expSub": "BI, ETL & Networking",
    "kpi.awardsLabel": "Awards",
    "kpi.awardsValue": "3 Awards",
    "kpi.awardsSub": "Maratech, Agentic & Bal",
    "profile.eyebrow": "About",
    "profile.title": "Profile & Education",
    "profile.bioTitle": "Business Intelligence, Data Engineering & Data Science",
    "profile.bioP1": "Computer engineering student specializing in <strong>ERP-BI</strong> at <strong>ESPRIT</strong>, passionate about <strong>Business Intelligence, Data Engineering, and Data Science</strong>. I have built strong skills in designing decision-support solutions, data integration and processing (ETL), Data Warehouse modeling, and Machine Learning.",
    "profile.bioP2": "My internships at <strong>Attijari Bank</strong> allowed me to apply these skills in real-world projects combining IT infrastructure, automation, and data analytics. Curious, rigorous, and a strong team player, I aim to deepen my expertise in building intelligent, data-driven solutions.",
    "edu.title": "Education",
    "edu.item1Date": "2022 – Present",
    "edu.item1Title": "Engineering Degree in Computer Science – ERP-BI Track",
    "edu.item1Desc": "ESPRIT — Private Higher School of Engineering and Technology",
    "edu.item2Title": "Mathematics Baccalaureate",
    "edu.item2Desc": "Scientific & Mathematical Foundation",
    "lang.title": "Languages",
    "lang.ar": "Arabic",
    "lang.arLevel": "Native",
    "lang.fr": "French",
    "lang.en": "English",
    "lang.de": "German",
    "lang.pdfBtn": "PDF Certificate",
    "lang.frPdfTitle": "TCF Certificate — French B2",
    "lang.enPdfTitle": "English B2 Certificate",
    "exp.eyebrow": "Career",
    "exp.title": "Professional Experience",
    "awards.eyebrow": "Recognition & Leadership",
    "awards.title": "Awards & Volunteering",
    "awards.tiliBadge": "1st Prize · Maratech Hackathon",
    "awards.tiliTitle": "Winning Project — TILI Internal Management Platform",
    "awards.tiliDesc": "Built in 42 hours as a team: a smart web platform for the Tunisia Inclusive Labor Institute (TILI) featuring document management, project and task tracking, meeting management, role-based access, version history, dashboards, and full traceability.",
    "awards.tiliExtra": "Advanced accessibility: gesture-based navigation, multilingual voice assistant, and an AI-powered chatbot.",
    "awards.tiliTagAi": "AI API",
    "awards.tiliTagVoice": "Voice & Gesture Recognition",
    "awards.dalilaBadge": "TOP 6 · ESPRIT Agentic Hackathon",
    "awards.dalilaTitle": "Dalila — AI Agent for the Industrial Land Agency (AFI)",
    "awards.dalilaDesc": "Multilingual AI agent serving investors in 8 languages (Tunisian Arabic in Arabic script and Arabizi, French, English, Standard Arabic, Algerian, Libyan, German, Turkish) via both text and voice (Whisper STT, gTTS, Web Speech API). It searches and compares industrial plots, routes users to the 8 AFI departments, prepares acquisition requests, and learns autonomously under supervision.",
    "awards.dalilaExtra": "Zero hallucination: all prices, areas, and availability are read directly from the AFI database (SQLite, OWL 2 / RDF / SPARQL ontology, semantic search) with an interactive Leaflet map (50 zones, KML boundaries, radius search) and Laravel HTTP API integration.",
    "awards.dalilaTagLaravel": "Laravel API",
    "awards.balBadge": "Official Selection",
    "awards.balTitle": "ESPRIT Project Ball",
    "awards.balDesc": "Selected in recognition of the project's technical quality and innovative approach.",
    "assoc.title": "Volunteering & Leadership",
    "assoc.date1": "2025 – Present",
    "assoc.role1": "Head of Projects Department",
    "assoc.role2": "Communications Lead",
    "assoc.role3": "Event Organization Assistant",
    "projects.eyebrow": "Portfolio",
    "projects.title": "Academic & Technical Projects",
    "filter.all": "All",
    "filter.bi": "BI & Data",
    "filter.ai": "AI & ML",
    "filter.web": "Web & Mobile",
    "filter.sys": "Systems & Desktop",
    "skills.eyebrow": "Tech Stack",
    "skills.title": "Technical Skills",
    "certs.eyebrow": "Credentials",
    "certs.title": "Certifications",
    "contact.eyebrow": "Let's work together",
    "contact.title": "Get in Touch",
    "contact.desc": "Looking for opportunities in <strong>Data Management, Business Intelligence, Data Engineering</strong>, or innovative projects and internships.",
    "contact.emailLabel": "Email",
    "contact.phoneLabel": "Phone",
    "contact.locLabel": "Location",
    "form.name": "Full Name",
    "form.namePh": "Your name",
    "form.email": "Email",
    "form.emailPh": "you@example.com",
    "form.message": "Message",
    "form.messagePh": "Your message...",
    "form.submit": "Send via Email Client",
    "footer.copy": "Faidi Koussay — Computer Engineering Student (ERP & BI).",
    "footer.top": "Back to top ↑",
    "modal.open": "Open / Download",
    "common.viewGithub": "View on GitHub",
    "common.viewReportPdf": "View Report (PDF)",
    "common.viewCertPdf": "View Certificate (PDF)",
    "common.viewBadge": "View Badge ↗",
    "common.linkPlaceholder": "Link to configure",
    "common.copy": "Copy",
    "common.copied": "Copied:",
    "common.copyFail": "Unable to copy automatically.",
    "common.issued": "Issued:",
    "common.openingMail": "Opening your email client...",
    "common.mailSubject": "[Portfolio] Message from"
  }
};

let currentLang = localStorage.getItem("fk_lang") === "en" ? "en" : "fr";
let currentFilter = "all";

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.fr[key] || key;
}

function localizedItem(item) {
  if (currentLang === "en" && item.en) {
    return { ...item, ...item.en };
  }
  return item;
}

function renderExperiences() {
  const timeline = document.getElementById("experiencesTimeline");
  if (!timeline || !PORTFOLIO_DATA.experiences) return;

  timeline.innerHTML = PORTFOLIO_DATA.experiences
    .map((raw) => {
      const exp = localizedItem(raw);
      const isPlaceholder = exp.github && exp.github.includes("votre-username");
      const githubBtn = exp.github
        ? `
          <a
            href="${exp.github}"
            target="_blank"
            rel="noopener noreferrer"
            class="github-link"
          >
            ${GITHUB_ICON}
            ${t("common.viewGithub")}
          </a>
        `
        : "";
      const pdfBtn = exp.pdf
        ? `
          <button
            type="button"
            class="pdf-link"
            data-pdf="${exp.pdf}"
            data-pdf-title="${exp.title} — ${exp.company}"
          >
            ${PDF_ICON}
            ${t("common.viewReportPdf")}
          </button>
        `
        : "";
      const footer =
        githubBtn || pdfBtn
          ? `
          <div class="project-footer">
            <div class="footer-actions">
              ${githubBtn}
              ${pdfBtn}
            </div>
            ${isPlaceholder ? `<span class="github-hint">${t("common.linkPlaceholder")}</span>` : ""}
          </div>
        `
          : "";

      return `
        <article class="timeline-item glass-card">
          <div class="timeline-meta">
            <span class="timeline-date">${exp.date}</span>
            <span class="timeline-company">${exp.company}</span>
          </div>
          <h3>${exp.title}</h3>
          <ul>
            ${exp.points.map((pt) => `<li>${pt}</li>`).join("")}
          </ul>
          <div class="tag-row">
            ${exp.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
          ${footer}
        </article>
      `;
    })
    .join("");
}

function renderProjects(filter = currentFilter) {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  const filtered =
    filter === "all"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === filter);

  grid.innerHTML = filtered
    .map((raw) => {
      const project = localizedItem(raw);
      const isPlaceholder = project.github && project.github.includes("votre-username");
      const footer = project.github
        ? `
          <div class="project-footer">
            <a
              href="${project.github}"
              target="_blank"
              rel="noopener noreferrer"
              class="github-link"
            >
              ${GITHUB_ICON}
              ${t("common.viewGithub")}
            </a>
            ${isPlaceholder ? `<span class="github-hint">${t("common.linkPlaceholder")}</span>` : ""}
          </div>
        `
        : "";

      return `
        <article class="glass-card project-card">
          <div>
            <div class="project-head">
              <span class="project-category">${project.categoryLabel}</span>
              <span class="project-year">${project.year}</span>
            </div>
            <h3>${project.title}</h3>
            <p style="font-size: 0.88rem; margin-bottom: 0.65rem;">${project.subtitle}</p>
            <ul class="project-points">
              ${project.points.map((pt) => `<li>${pt}</li>`).join("")}
            </ul>
            <div class="tag-row">
              ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
            </div>
          </div>
          ${footer}
        </article>
      `;
    })
    .join("");
}

function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  if (!grid) return;

  grid.innerHTML = PORTFOLIO_DATA.skills
    .map((raw) => {
      const group = localizedItem(raw);
      return `
      <article class="glass-card skill-card">
        <h3>${group.title}</h3>
        <div class="tag-row">
          ${group.items.map((item) => `<span class="tag">${item}</span>`).join("")}
        </div>
      </article>
    `;
    })
    .join("");
}

function renderCertifications() {
  const grid = document.getElementById("certsGrid");
  if (!grid) return;

  grid.innerHTML = PORTFOLIO_DATA.certifications
    .map((cert) => {
      const badgeBtn = cert.url
        ? `
          <a
            href="${cert.url}"
            target="_blank"
            rel="noopener noreferrer"
            class="github-link"
          >
            ${t("common.viewBadge")}
          </a>
        `
        : "";
      const pdfBtn = cert.pdf
        ? `
          <button
            type="button"
            class="pdf-link"
            data-pdf="${cert.pdf}"
            data-pdf-title="${cert.title} — ${cert.issuer}"
          >
            ${PDF_ICON}
            ${t("common.viewCertPdf")}
          </button>
        `
        : "";
      const footer =
        badgeBtn || pdfBtn
          ? `
          <div class="project-footer">
            <div class="footer-actions">
              ${badgeBtn}
              ${pdfBtn}
            </div>
          </div>
        `
          : "";

      return `
      <article class="glass-card cert-card">
        <div>
          <span class="cert-issuer">${cert.issuer}</span>
          <h3>${cert.title}</h3>
        </div>
        <div>
          <span class="cert-date">${t("common.issued")} ${cert.date}</span>
          ${footer}
        </div>
      </article>
    `;
    })
    .join("");
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "fr";
  localStorage.setItem("fk_lang", currentLang);
  document.documentElement.setAttribute("lang", currentLang);
  document.title = t("pageTitle");

  document.querySelectorAll("[data-lang-opt]").forEach((el) => {
    el.classList.toggle("active", el.dataset.langOpt === currentLang);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
  });

  document.querySelectorAll("[data-i18n-pdf-title]").forEach((el) => {
    el.setAttribute("data-pdf-title", t(el.dataset.i18nPdfTitle));
  });

  renderExperiences();
  renderProjects(currentFilter);
  renderSkills();
  renderCertifications();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function initTheme() {
  const root = document.documentElement;
  const saved = localStorage.getItem("fk_theme");
  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  }

  const toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("fk_theme", next);
    });
  }
}

function initLangToggle() {
  const toggle = document.getElementById("langToggle");
  if (!toggle) return;
  toggle.addEventListener("click", () => {
    applyLanguage(currentLang === "fr" ? "en" : "fr");
  });
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter || "all";
      renderProjects(currentFilter);
    });
  });
}

function initNavigation() {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  if (!menuBtn || !navLinks) return;

  const navItems = Array.from(navLinks.querySelectorAll(".nav-item"));
  const setActiveNav = (sectionId) => {
    navItems.forEach((item) => {
      item.classList.toggle("active", item.dataset.section === sectionId);
    });
  };

  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      if (link.dataset.section) setActiveNav(link.dataset.section);
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  const sections = ["hero", "profil", "experiences", "projets", "competences", "certifications", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (sections.length) {
    const onScroll = () => {
      const scrollPos = window.scrollY + 140;
      let activeId = "hero";
      for (const sec of sections) {
        if (sec.offsetTop <= scrollPos) {
          activeId = sec.id;
        }
      }
      setActiveNav(activeId);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
}

function initCopyButtons() {
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`${t("common.copied")} ${value}`);
      } catch {
        showToast(t("common.copyFail"));
      }
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const message = document.getElementById("senderMessage").value.trim();

    const subject = encodeURIComponent(`${t("common.mailSubject")} ${name}`);
    const body = encodeURIComponent(`Nom / Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:koussay.faidi@esprit.tn?subject=${subject}&body=${body}`;
    showToast(t("common.openingMail"));
  });
}

function initPdfModal() {
  const modal = document.getElementById("pdfModal");
  const frame = document.getElementById("pdfFrame");
  const titleEl = document.getElementById("pdfModalTitle");
  const openTab = document.getElementById("pdfOpenTab");
  const closeBtn = document.getElementById("pdfCloseBtn");
  if (!modal || !frame || !titleEl || !openTab) return;

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    frame.src = "";
  };

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-pdf]");
    if (trigger) {
      const pdfUrl = trigger.dataset.pdf;
      const pdfTitle = trigger.dataset.pdfTitle || "PDF";
      titleEl.textContent = pdfTitle;
      frame.src = pdfUrl;
      openTab.href = pdfUrl;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      return;
    }

    if (e.target.closest("[data-close-pdf]")) {
      closeModal();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initTheme();
  initLangToggle();
  applyLanguage(currentLang);
  initFilters();
  initNavigation();
  initCopyButtons();
  initContactForm();
  initPdfModal();
});
