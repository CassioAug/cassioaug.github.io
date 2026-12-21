// js/scripts.js

// Language translations
const translations = {
  pt: {
    // Navigation
    home: "Início",
    about: "Sobre",
    skills: "Habilidades",

    // Hero Section
    heroTitle: "Advogado",
    heroSubtitle:
      "Direito Civil, Trabalhista e Previdenciário · Tecnologia e Sistemas",
    heroOab: "OAB/MG nº 167.341 (Ativa)",
    heroDescription:
      "10 anos de atuação contenciosa e consultiva, unindo rigor jurídico ao uso prático de tecnologia, automação e desenvolvimento de sistemas no dia a dia.",
    viewAbout: "Conhecer minha trajetória",
    viewSkills: "Habilidades",

    // About Section
    aboutTitle: "Sobre Mim",
    aboutDescription:
      "Advogado com 10 anos de experiência em contencioso e consultivo nas áreas Cível, Trabalhista e Previdenciária. Formado também em Análise e Desenvolvimento de Sistemas, integro tecnologia, análise de dados e automação de rotinas ao trabalho jurídico e corporativo com organização, sigilo e foco em resultados concretos.",
    educationTitle: "Formação Acadêmica e Idiomas",
    degree1: "Bacharelado em Direito",
    degree1Desc: "Centro Universitário Newton Paiva (2011–2015)",
    degree2: "Análise e Desenvolvimento de Sistemas",
    degree2Desc: "Centro Universitário Internacional – UNINTER (2024–2026)",
    degree3: "Técnico em Informática",
    degree3Desc: "Colégio COTEMIG (2012)",
    languagesLabel: "Idiomas",
    languagesDesc:
      "Inglês avançado (Duolingo English Test 140/160) · Espanhol intermediário",
    experienceTitle: "Experiência Profissional",
    job1: "Advocacia Contenciosa e Consultiva",
    job1Desc:
      "10 anos de atuação em Direito Civil (consumidor, família, alimentos e contratos), Trabalhista e Previdenciário (esfera judicial e administrativa junto ao MeuINSS), com condução de petições, recursos, audiências e acordos.",
    job2: "Atuação Jurídica Corporativa",
    job2Desc:
      "Consultoria preventiva, análise e revisão de contratos, compliance trabalhista e apoio jurídico a rotinas de Recursos Humanos, contabilidade e conformidade documental.",
    job3: "Tecnologia e Sistemas Aplicados",
    job3Desc:
      "Desenvolvimento prático de scripts, ferramentas e automações integradas diariamente ao fluxo de trabalho jurídico e administrativo, voltadas à organização de dados, documentos e controle de rotinas.",

    // Skills Section
    skillsTitle: "Habilidades e Atuação",
    skillsDescription:
      "Atuação consolidada no Direito aliada a domínio prático em tecnologia e sistemas.",
    legalSkills: "Atuação Jurídica",
    legalSkill1: "• Direito Civil e do Consumidor",
    legalSkill2: "• Direito de Família e Alimentos",
    legalSkill3: "• Direito Trabalhista e Compliance",
    legalSkill4: "• Direito Previdenciário (judicial e MeuINSS/RGPS)",
    legalSkill5: "• Contratos, Petições, Recursos, Audiências e Acordos",
    legalSkill6:
      "• Sistemas Judiciais e Gov.br (PJe, e-SAJ, eproc, Projudi, JPe-Themis)",
    techSkills: "Competências Técnicas",
    techSkill1:
      "• Python e Automação (ferramentas CLI, processamento de PDFs, XML e planilhas)",
    techSkill2: "• Scripting e Sistemas (Bash/Linux, PowerShell/Windows, Git)",
    techSkill3: "• Desenvolvimento Web (HTML, CSS, JavaScript, Bootstrap)",
    techSkill4:
      "• Bancos de Dados (SQL/SQLite e NoSQL) e Estruturação de Dados (JSON, CSV)",
    techSkill5: "• APIs e Integração de Sistemas",
    techSkill6: "• Segurança da Informação, Privacidade e LGPD",
    integrationTitle: "Direito e Tecnologia na Prática",
    integrationDescription:
      "A combinação entre a prática jurídica e o desenvolvimento de sistemas me permite atuar com maior precisão, organização e eficiência. Seja na condução técnica de processos e contratos, seja na estruturação de dados e automação de rotinas administrativas e jurídicas, o foco está sempre em soluções claras, confiáveis e adaptadas à necessidade real de cada demanda.",

    // Footer
    footerText:
      "© 2026 Cássio Augusto Couto Soares · OAB/MG nº 167.341. Todos os direitos reservados.",
  },

  en: {
    // Navigation
    home: "Home",
    about: "About",
    skills: "Skills",

    // Hero Section
    heroTitle: "Lawyer",
    heroSubtitle: "Civil, Labor & Social Security Law · Technology & Systems",
    heroOab: "OAB/MG No. 167.341 (Active)",
    heroDescription:
      "10 years of litigation and advisory experience, combining legal rigor with the practical daily use of technology, automation, and systems development.",
    viewAbout: "View My Background",
    viewSkills: "Skills",

    // About Section
    aboutTitle: "About Me",
    aboutDescription:
      "Lawyer with 10 years of experience in litigation and advisory work across Civil, Labor, and Social Security Law. Also trained in Systems Analysis and Development, I integrate technology, data handling, and workflow automation into legal and corporate practice with organization, confidentiality, and focus on practical results.",
    educationTitle: "Academic Background & Languages",
    degree1: "Bachelor of Laws (LL.B.)",
    degree1Desc: "Newton Paiva University Center (2011–2015)",
    degree2: "Systems Analysis and Development",
    degree2Desc: "International University Center – UNINTER (2024–2026)",
    degree3: "IT Technician",
    degree3Desc: "Cotemig College (2012)",
    languagesLabel: "Languages",
    languagesDesc:
      "Advanced English (Duolingo English Test 140/160) · Intermediate Spanish",
    experienceTitle: "Professional Experience",
    job1: "Litigation & Advisory Law",
    job1Desc:
      "10 years practicing Civil Law (consumer, family, child support, and contracts), Labor Law, and Social Security Law (judicial and administrative proceedings via MeuINSS), handling pleadings, appeals, hearings, and settlements.",
    job2: "Corporate Legal Practice",
    job2Desc:
      "Preventive consulting, contract drafting and review, labor compliance, and legal support for HR, accounting, and documentary compliance routines.",
    job3: "Applied Technology & Systems",
    job3Desc:
      "Hands-on development of scripts, tools, and automations integrated daily into legal and administrative workflows, focused on organizing data, documents, and routine controls.",

    // Skills Section
    skillsTitle: "Skills & Practice Areas",
    skillsDescription:
      "Consolidated legal practice combined with hands-on proficiency in technology and systems.",
    legalSkills: "Legal Practice",
    legalSkill1: "• Civil & Consumer Law",
    legalSkill2: "• Family Law & Child Support",
    legalSkill3: "• Labor Law & Compliance",
    legalSkill4: "• Social Security Law (judicial & MeuINSS/RGPS)",
    legalSkill5: "• Contracts, Pleadings, Appeals, Hearings & Settlements",
    legalSkill6:
      "• Brazilian Court & Gov.br Systems (PJe, e-SAJ, eproc, Projudi, JPe-Themis)",
    techSkills: "Technical Skills",
    techSkill1:
      "• Python & Automation (CLI tools, PDF, XML & spreadsheet processing)",
    techSkill2: "• Scripting & Systems (Bash/Linux, PowerShell/Windows, Git)",
    techSkill3: "• Web Development (HTML, CSS, JavaScript, Bootstrap)",
    techSkill4:
      "• Databases (SQL/SQLite & NoSQL) & Structured Data (JSON, CSV)",
    techSkill5: "• APIs & Systems Integration",
    techSkill6: "• Information Security, Privacy & Data Protection (LGPD)",
    integrationTitle: "Law & Technology in Practice",
    integrationDescription:
      "Combining legal practice with systems development allows me to work with greater precision, organization, and efficiency. Whether conducting litigation and contract review or structuring data and automating administrative and legal routines, the focus is always on clear, reliable solutions tailored to each case's real needs.",

    // Footer
    footerText:
      "© 2026 Cássio Augusto Couto Soares · OAB/MG No. 167.341. All rights reserved.",
  },
};

// Current language
let currentLanguage = "pt";

// DOM Content Loaded
document.addEventListener("DOMContentLoaded", function () {
  // Initialize language
  updateLanguage();

  // Theme toggle functionality
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }

  // Language switcher functionality
  const languageOptions = document.querySelectorAll(".language-option");
  languageOptions.forEach((option) => {
    option.addEventListener("click", function (e) {
      e.preventDefault();
      currentLanguage = this.getAttribute("data-lang");
      document.getElementById("currentLanguage").textContent =
        currentLanguage.toUpperCase();
      document.documentElement.lang =
        currentLanguage === "pt" ? "pt-BR" : "en";
      updateLanguage();
    });
  });

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const navbarHeight = document.querySelector(".navbar").offsetHeight;
        const targetPosition = targetElement.offsetTop - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });

        history.pushState(null, null, targetId);
      }
    });
  });

  // Update active nav link on scroll
  window.addEventListener("scroll", updateActiveNavLink);
  updateActiveNavLink();
});

// Update active nav link based on scroll position
function updateActiveNavLink() {
  const sections = document.querySelectorAll("section[id]");
  const navbar = document.querySelector(".navbar");
  const navbarHeight = navbar ? navbar.offsetHeight : 0;
  let current = "";

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - navbarHeight - 50) {
      current = section.getAttribute("id");
    }
  });

  // Highlight last section when scrolled to bottom
  if (
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2
  ) {
    const lastSection = sections[sections.length - 1];
    if (lastSection) {
      current = lastSection.getAttribute("id");
    }
  }

  document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

// Update language function
function updateLanguage() {
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (translations[currentLanguage][key]) {
      element.textContent = translations[currentLanguage][key];
    }
  });
}

// Theme toggle function
function toggleTheme() {
  const currentTheme = document.body.getAttribute("data-bs-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";

  document.body.setAttribute("data-bs-theme", newTheme);

  const themeIcon = document.querySelector("#themeToggle i");
  if (themeIcon) {
    if (newTheme === "dark") {
      themeIcon.classList.remove("fa-moon");
      themeIcon.classList.add("fa-sun");
    } else {
      themeIcon.classList.remove("fa-sun");
      themeIcon.classList.add("fa-moon");
    }
  }

  localStorage.setItem("theme", newTheme);
}

// Check for saved theme preference
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  document.body.setAttribute("data-bs-theme", savedTheme);

  const themeIcon = document.querySelector("#themeToggle i");
  if (themeIcon && savedTheme === "dark") {
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
  }
}
