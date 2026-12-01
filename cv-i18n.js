(function () {
  var dict = {
    es: {
      docTitle: "Héctor Luis Díaz Padilla · Currículum",
      metaDesc: "Currículum de Héctor Luis Díaz Padilla, desarrollador full stack. Sistema de Gestión de la Investigación de la UNAH, DICIHT, Angular, Node.js y SQL Server.",
      themeLight: "Claro",
      themeDark: "Oscuro",
      toolbarAria: "Controles del currículum",
      langGroupAria: "Idioma",
      themeGroupAria: "Tema",
      kicker: "Desarrollador full stack · Honduras",
      role: "Desarrollo software de punta a punta: interfaz, API, datos y el momento en que el producto sale a producción y la gente lo usa.",
      phone: "Teléfono",
      email: "Correo",
      emailInst: "Correo institucional",
      system: "Sistema",
      eduLabel: "Formación",
      eduInline: "UNAH · desde 2020",
      profileTitle: "Perfil",
      profileLead: "Desarrollador full stack y estudiante de Ingeniería en Sistemas Computacionales en la Universidad Nacional Autónoma de Honduras (desde 2020). Desde el <strong>12 de febrero de 2025</strong> integro el equipo de desarrollo del Sistema de Gestión de la Investigación (SGI) de la Dirección de Investigación Científica, Humanística y Tecnológica (DICIHT): evolución de módulos, calidad de flujos, soporte a operación y estabilización de la versión en producción en <a href=\"https://sgi.unah.edu.hn\">sgi.unah.edu.hn</a>. Trabajo con Angular 18, TypeScript, Node.js, Express y Microsoft SQL Server. Uso <strong>GitHub</strong> y <strong>GitLab</strong> en el día a día (ramas, merge requests / pull requests y entrega colaborativa). Además aplico <strong>Python</strong> para análisis de datos y trabajo con <strong>redes neuronales</strong> orientadas a asistentes virtuales. He participado en proyectos de software colaborativos públicos, con trabajo en equipo multidisciplinario.",
      expIdx: "02 · Experiencia",
      expDates: "12 de febrero de 2025 – 25 de noviembre de 2026",
      expRole: "Desarrollador full stack",
      expOrg: "Dirección de Investigación Científica, Humanística y Tecnológica",
      expUni: "Universidad Nacional Autónoma de Honduras",
      jobTitle: "Sistema de Gestión de la Investigación (SGI)",
      orgLine: "Integrante del equipo de desarrollo del SGI — plataforma institucional tipo CRIS en producción nacional.",
      exp1: "Desarrollo frontend y backend del SGI (línea SGI-V1.0.0): interfaces en <strong>Angular 18.2</strong> y <strong>TypeScript 5.5</strong>, APIs REST en <strong>Node.js</strong> con <strong>Express 4.21</strong>, y persistencia en <strong>Microsoft SQL Server</strong> mediante el controlador <strong>mssql 11</strong> y procedimientos almacenados.",
      exp2: "Participación en la evolución de módulos institucionales de investigación: formularios, validaciones, dashboards, convocatorias, publicaciones y recorridos operativos del investigador y del gestor.",
      exp3: "Trabajo sobre un sistema ya en uso: corrección de incidencias, mejora continua de flujos críticos (carga, vacío, error, roles y sesiones) y coherencia entre interfaz y API.",
      exp4: "Apoyo en componentes de seguridad y operación: autenticación con <strong>JWT 9</strong>, acceso institucional con <strong>Azure AD (MSAL Angular 6 / MSAL Browser 5)</strong>, hash de contraseñas con <strong>bcrypt 6</strong>, control de sesiones y validación de entradas y archivos.",
      exp5: "Integraciones de soporte al producto: correo con <strong>Nodemailer 9</strong>, notificaciones con <strong>Firebase Admin 12</strong>, generación y manejo de documentos (PDF/Excel) y resguardo de archivos en entornos separados de desarrollo, pruebas y producción.",
      exp6: "Colaboración con control de versiones en <strong>GitLab</strong> y <strong>GitHub</strong>: ramas, revisiones, merge/pull requests y entrega alineada a la arquitectura del monorepo institucional.",
      m1: "Investigadores registrados",
      m2: "Proyectos en la plataforma",
      m3: "Usuarios activos",
      m4: "Certificados con validación QR",
      note: "Indicadores institucionales del SGI presentados en COMPDES 2026. El sistema redujo tiempos de registro, revisión, constancias y reportes: varios procesos pasaron de semanas a unos días, y la verificación de certificados quedó inmediata. La cobertura descrita incluye facultades, campus, institutos, observatorios y grupos de investigación.",
      chipsAria: "Módulos del SGI",
      chip1: "Censo de investigadores",
      chip2: "Perfil de autoservicio",
      chip3: "Gestión de proyectos",
      chip4: "Becas",
      chip5: "Congresos y constancias",
      chip6: "Validador QR",
      chip7: "Producción científica",
      chip8: "Catálogo digital",
      chip9: "Portal público de CTI",
      chip10: "Solicitudes y notificaciones",
      chip11: "Archivos y repositorio",
      chip12: "Soporte y mantenimiento",
      techAria: "Tecnologías principales",
      collabIdx: "03 · Proyectos colaborativos",
      collabTitle: "Desarrollo en equipo",
      collabNote: "Participación general · enlaces públicos",
      movuDates: "13 de marzo de 2025 – 24 de abril de 2025",
      movuText: "Plataforma colaborativa de movilidad desarrollada en equipo. Participación en flujos de registro y autenticación, recuperación de acceso por correo y módulos de consulta de viajes y calificaciones. Stack del proyecto: <strong>Next.js 15.2</strong>, <strong>React 19</strong>, <strong>TypeScript 5.8</strong>, <strong>Clerk 6.14</strong> y <strong>Nodemailer 6.10</strong>.",
      isTitle: "Ingeniería del Software · Frontend",
      isDates: "27 de junio de 2024 – 21 de agosto de 2024",
      isText: "Sistema académico colaborativo orientado a la gestión departamental. Participación en módulos de interfaz para jefatura de departamento, formularios, filtros y validaciones de flujos académicos. Stack del proyecto: <strong>React 18.2</strong>, <strong>Vite 5.2</strong> y <strong>React Router 6.24</strong>.",
      isLink: "Ver repositorio en GitHub",
      macDates: "16 de julio de 2022 – 18 de agosto de 2022",
      macText: "Proyecto colaborativo de aplicación web. Participación en la interfaz de acceso y en la integración de cambios al tronco del repositorio. Stack del proyecto: <strong>HTML</strong>, <strong>CSS</strong>, <strong>JavaScript</strong> y <strong>Express 4.16</strong>.",
      workTitle: "Forma de trabajo",
      workText: "En todos los casos el trabajo fue colaborativo: se entiende el proceso antes de implementar, se respeta la arquitectura del repositorio, se prueba el flujo completo y se entrega el cambio en un estado mantenible para el resto del equipo.",
      divIdx: "04 · Divulgación",
      divTitle: "Congresos y producto institucional",
      compdesTitle: "COMPDES 2026 · El Salvador",
      compdesText: "El SGI-UNAH fue presentado en el XIX Congreso Iberoamericano de Computación para el Desarrollo, Universidad de El Salvador, San Salvador, del 22 al 24 de julio de 2026. Como desarrollador del sistema en producción desde febrero de 2025, formo parte del equipo técnico cuyo trabajo sustentó esa ponencia sobre arquitectura, operación e impacto institucional.",
      ceatTitle: "CEAT 2026 · UNAH",
      ceatText: "El SGI-UNAH participó en el Congreso Internacional de Economía, Administración y Tecnología (CEAT-2026), Facultad de Ciencias Económicas, Administrativas y Contables de la UNAH. La ponencia fue «Sistema de Gestión de la Investigación de la UNAH - Transformación digital con un enfoque de Ciencia Abierta». Como desarrollador del sistema en producción desde febrero de 2025, formo parte del equipo técnico cuyo trabajo sustentó esa presentación.",
      prodTitle: "Sistema en producción",
      prodText: "Plataforma oficial de gestión de la investigación de la UNAH, con cobertura en facultades, campus e instancias de investigación. Acceso público: <a href=\"https://sgi.unah.edu.hn\">sgi.unah.edu.hn</a>.",
      presTitle: "Presentación COMPDES 2026",
      presText: "Material de la ponencia del SGI-UNAH disponible en línea para consulta técnica y académica.",
      presLink: "Ver presentación interactiva",
      portalTitle: "Portal de investigación",
      portalText: "Cara pública de la investigación institucional: temas, proyectos y aporte a los Objetivos de Desarrollo Sostenible.",
      portalLink: "Portal de investigación UNAH",
      stackIdx: "05 · Herramientas",
      stackTitle: "Stack tecnológico",
      stackNote: "Tecnologías y versiones que utilizo",
      s1Title: "Lenguajes",
      s1Text: "TypeScript 5.5–5.8, JavaScript (ES moderno), Python, SQL (T-SQL), HTML5 y CSS3.",
      s2Title: "Frontend",
      s2Text: "Angular 18.2, Angular Material 18.2, PrimeNG 17.18, RxJS 7.8, Chart.js 4.5, Capacitor 6.1, MSAL Angular 6.0, Next.js 15.2, React 19 / React 18.2, Vite 5.2, React Router 6.24.",
      s3Title: "Backend",
      s3Text: "Node.js, Express 4.21 / 4.16, JWT 9.0, bcrypt 6.0, express-validator, express-rate-limit 7.4, Nodemailer 9.1 / 6.10, Multer 1.4, Firebase Admin 12.7, Clerk 6.14.",
      s4Title: "Datos y análisis",
      s4Text: "Microsoft SQL Server con mssql 11.0, procedimientos almacenados, modelado relacional. Python para análisis de datos, procesamiento de información y apoyo a decisiones.",
      s5Title: "IA y asistentes",
      s5Text: "Trabajo con redes neuronales y asistentes virtuales: diseño de flujos conversacionales, integración con APIs y apoyo a automatización de atención o consulta.",
      s6Title: "Nube e identidad",
      s6Text: "Azure AD (MSAL Browser 5.18 / MSAL Angular 6.0), Firebase / web push, almacenamiento de archivos y separación de entornos.",
      s7Title: "Entrega",
      s7Text: "Git con <strong>GitHub</strong> y <strong>GitLab</strong> (ramas, pull/merge requests, revisiones). Trabajo colaborativo e integración al tronco del proyecto en ambos entornos.",
      s8Title: "Producto",
      s8Text: "Evolución de módulos existentes, usabilidad, documentación operativa y mantenimiento posterior al despliegue.",
      eduIdx: "06 · Formación",
      eduTitle: "Estudios",
      eduDegree: "Ingeniería en Sistemas Computacionales",
      eduDates: "2020 – actualidad",
      eduUni: "Universidad Nacional Autónoma de Honduras",
      eduOrg: "Pasantía profesional en la DICIHT, del 12 de febrero de 2025 al 25 de noviembre de 2026.",
      eduText: "Desarrollo de software institucional: del módulo a la operación en producción, con usuarios reales de la universidad.",
      linksIdx: "07 · Evidencias",
      linksTitle: "Enlaces públicos",
      lSgi: "Sistema en producción · SGI-UNAH",
      lGh: "Perfil y colaboraciones",
      lGl: "Perfil de desarrollo",
      lPort: "Portafolio",
      lPortS: "Sitio personal · GitHub Pages",
      lComp: "Presentación COMPDES 2026",
      lCompS: "Ponencia del SGI-UNAH en El Salvador",
      lPortal: "Portal de investigación UNAH",
      lPortalS: "Temas, proyectos y ODS",
      lMovu: "Proyecto colaborativo · 13 mar 2025 – 24 abr 2025",
      lMovuDemo: "Demostración pública",
      lIs: "Proyecto colaborativo · 27 jun 2024 – 21 ago 2024",
      lMac: "Proyecto colaborativo · 16 jul 2022 – 18 ago 2022",
      altUnah: "Universidad Nacional Autónoma de Honduras",
      altDiciht: "Vicerrectoría Académica y DICIHT",
      altUes: "Universidad de El Salvador",
      altCeat: "CEAT · Congreso de Economía, Administración y Tecnología",
      altSgi: "Sistema de Gestión de la Investigación",
      footerMeta: "Currículum para uso general · 2026"
    },
    en: {
      docTitle: "Héctor Luis Díaz Padilla · Résumé",
      metaDesc: "Résumé of Héctor Luis Díaz Padilla, full-stack developer. Research Management System of UNAH, DICIHT, Angular, Node.js and SQL Server.",
      themeLight: "Light",
      themeDark: "Dark",
      toolbarAria: "Résumé controls",
      langGroupAria: "Language",
      themeGroupAria: "Theme",
      kicker: "Full-stack developer · Honduras",
      role: "I build software end to end: interface, API, data, and the moment the product goes to production and people actually use it.",
      phone: "Phone",
      email: "Email",
      emailInst: "Institutional email",
      system: "System",
      eduLabel: "Education",
      eduInline: "UNAH · since 2020",
      profileTitle: "Profile",
      profileLead: "Full-stack developer and Computer Systems Engineering student at the National Autonomous University of Honduras (since 2020). Since <strong>February 12, 2025</strong> I have been on the development team of the Research Management System (SGI) at the Directorate of Scientific, Humanistic and Technological Research (DICIHT): evolving modules, checking workflow quality, supporting operations and stabilizing the production release at <a href=\"https://sgi.unah.edu.hn\">sgi.unah.edu.hn</a>. I work with Angular 18, TypeScript, Node.js, Express and Microsoft SQL Server. I use <strong>GitHub</strong> and <strong>GitLab</strong> every day (branches, merge requests / pull requests and collaborative delivery). I also apply <strong>Python</strong> for data analysis and work with <strong>neural networks</strong> aimed at virtual assistants. I have taken part in public collaborative software projects, working on multidisciplinary teams.",
      expIdx: "02 · Experience",
      expDates: "February 12, 2025 – November 25, 2026",
      expRole: "Full-stack developer",
      expOrg: "Directorate of Scientific, Humanistic and Technological Research",
      expUni: "National Autonomous University of Honduras",
      jobTitle: "Research Management System (SGI)",
      orgLine: "Member of the SGI development team — a national production CRIS-style institutional platform.",
      exp1: "Frontend and backend development of SGI (SGI-V1.0.0 line): interfaces in <strong>Angular 18.2</strong> and <strong>TypeScript 5.5</strong>, REST APIs in <strong>Node.js</strong> with <strong>Express 4.21</strong>, and persistence in <strong>Microsoft SQL Server</strong> through the <strong>mssql 11</strong> driver and stored procedures.",
      exp2: "Took part in evolving institutional research modules: forms, validations, dashboards, calls, publications and the day-to-day paths of researchers and managers.",
      exp3: "Work on a system already in use: incident fixes, continuous improvement of critical flows (loading, empty, error, roles and sessions) and consistency between the interface and the API.",
      exp4: "Support on security and operations: authentication with <strong>JWT 9</strong>, institutional access with <strong>Azure AD (MSAL Angular 6 / MSAL Browser 5)</strong>, password hashing with <strong>bcrypt 6</strong>, session control and validation of inputs and files.",
      exp5: "Product support integrations: email with <strong>Nodemailer 9</strong>, notifications with <strong>Firebase Admin 12</strong>, PDF/Excel document handling and file storage across separate development, testing and production environments.",
      exp6: "Version-control collaboration on <strong>GitLab</strong> and <strong>GitHub</strong>: branches, reviews, merge/pull requests and delivery aligned with the institutional monorepo architecture.",
      m1: "Registered researchers",
      m2: "Projects on the platform",
      m3: "Active users",
      m4: "Certificates with QR validation",
      note: "Institutional SGI indicators presented at COMPDES 2026. The system cut registration, review, certificate and report times: several processes went from weeks to a few days, and certificate checks became immediate. The coverage described includes faculties, campuses, institutes, observatories and research groups.",
      chipsAria: "SGI modules",
      chip1: "Researcher census",
      chip2: "Self-service profile",
      chip3: "Project management",
      chip4: "Scholarships",
      chip5: "Congresses and certificates",
      chip6: "QR validator",
      chip7: "Scientific output",
      chip8: "Digital catalog",
      chip9: "Public STI portal",
      chip10: "Requests and notifications",
      chip11: "Files and repository",
      chip12: "Support and maintenance",
      techAria: "Main technologies",
      collabIdx: "03 · Collaborative projects",
      collabTitle: "Team development",
      collabNote: "General participation · public links",
      movuDates: "March 13, 2025 – April 24, 2025",
      movuText: "Collaborative mobility platform built as a team. Participation in registration and authentication flows, email access recovery and trip and rating lookup modules. Project stack: <strong>Next.js 15.2</strong>, <strong>React 19</strong>, <strong>TypeScript 5.8</strong>, <strong>Clerk 6.14</strong> and <strong>Nodemailer 6.10</strong>.",
      isTitle: "Software Engineering · Frontend",
      isDates: "June 27, 2024 – August 21, 2024",
      isText: "Collaborative academic system aimed at department management. Participation in interface modules for the department head, forms, filters and academic flow validations. Project stack: <strong>React 18.2</strong>, <strong>Vite 5.2</strong> and <strong>React Router 6.24</strong>.",
      isLink: "View repository on GitHub",
      macDates: "July 16, 2022 – August 18, 2022",
      macText: "Collaborative web application project. Participation in the sign-in interface and in merging changes into the repository trunk. Project stack: <strong>HTML</strong>, <strong>CSS</strong>, <strong>JavaScript</strong> and <strong>Express 4.16</strong>.",
      workTitle: "Working approach",
      workText: "In every case the work was collaborative: understand the process before implementing, respect the repository architecture, test the full flow and leave the change in a state the rest of the team can maintain.",
      divIdx: "04 · Outreach",
      divTitle: "Conferences and institutional product",
      compdesTitle: "COMPDES 2026 · El Salvador",
      compdesText: "SGI-UNAH was presented at the 19th Ibero-American Congress on Computing for Development, University of El Salvador, San Salvador, July 22–24, 2026. As a developer of the production system since February 2025, I am part of the technical team whose work supported that talk on architecture, operations and institutional impact.",
      ceatTitle: "CEAT 2026 · UNAH",
      ceatText: "SGI-UNAH took part in the International Congress on Economics, Administration and Technology (CEAT-2026), Faculty of Economic, Administrative and Accounting Sciences at UNAH. The talk was “Research Management System of UNAH - Digital transformation with an Open Science approach.” As a developer of the production system since February 2025, I am part of the technical team whose work supported that presentation.",
      prodTitle: "System in production",
      prodText: "Official research management platform of UNAH, with coverage across faculties, campuses and research units. Public access: <a href=\"https://sgi.unah.edu.hn\">sgi.unah.edu.hn</a>.",
      presTitle: "COMPDES 2026 presentation",
      presText: "SGI-UNAH talk materials available online for technical and academic consultation.",
      presLink: "View interactive presentation",
      portalTitle: "Research portal",
      portalText: "Public face of institutional research: topics, projects and contribution to the Sustainable Development Goals.",
      portalLink: "UNAH research portal",
      stackIdx: "05 · Tools",
      stackTitle: "Technology stack",
      stackNote: "Technologies and versions I use",
      s1Title: "Languages",
      s1Text: "TypeScript 5.5–5.8, JavaScript (modern ES), Python, SQL (T-SQL), HTML5 and CSS3.",
      s2Title: "Frontend",
      s2Text: "Angular 18.2, Angular Material 18.2, PrimeNG 17.18, RxJS 7.8, Chart.js 4.5, Capacitor 6.1, MSAL Angular 6.0, Next.js 15.2, React 19 / React 18.2, Vite 5.2, React Router 6.24.",
      s3Title: "Backend",
      s3Text: "Node.js, Express 4.21 / 4.16, JWT 9.0, bcrypt 6.0, express-validator, express-rate-limit 7.4, Nodemailer 9.1 / 6.10, Multer 1.4, Firebase Admin 12.7, Clerk 6.14.",
      s4Title: "Data and analysis",
      s4Text: "Microsoft SQL Server with mssql 11.0, stored procedures and relational modeling. Python for data analysis, information processing and decision support.",
      s5Title: "AI and assistants",
      s5Text: "Work with neural networks and virtual assistants: conversational flow design, API integration and support for automating service or lookup.",
      s6Title: "Cloud and identity",
      s6Text: "Azure AD (MSAL Browser 5.18 / MSAL Angular 6.0), Firebase / web push, file storage and separation of environments.",
      s7Title: "Delivery",
      s7Text: "Git with <strong>GitHub</strong> and <strong>GitLab</strong> (branches, pull/merge requests, reviews). Collaborative work and integration into the project trunk in both environments.",
      s8Title: "Product",
      s8Text: "Evolution of existing modules, usability, operational documentation and maintenance after deployment.",
      eduIdx: "06 · Education",
      eduTitle: "Studies",
      eduDegree: "Computer Systems Engineering",
      eduDates: "2020 – present",
      eduUni: "National Autonomous University of Honduras",
      eduOrg: "Professional internship at DICIHT, from February 12, 2025 to November 25, 2026.",
      eduText: "Institutional software development: from the module to production operation, with real university users.",
      linksIdx: "07 · Evidence",
      linksTitle: "Public links",
      lSgi: "Production system · SGI-UNAH",
      lGh: "Profile and collaborations",
      lGl: "Development profile",
      lPort: "Portfolio",
      lPortS: "Personal site · GitHub Pages",
      lComp: "COMPDES 2026 presentation",
      lCompS: "SGI-UNAH talk in El Salvador",
      lPortal: "UNAH research portal",
      lPortalS: "Topics, projects and SDGs",
      lMovu: "Collaborative project · Mar 13, 2025 – Apr 24, 2025",
      lMovuDemo: "Public demo",
      lIs: "Collaborative project · Jun 27, 2024 – Aug 21, 2024",
      lMac: "Collaborative project · Jul 16, 2022 – Aug 18, 2022",
      altUnah: "National Autonomous University of Honduras",
      altDiciht: "Academic Vice-Rectorate and DICIHT",
      altUes: "University of El Salvador",
      altCeat: "CEAT · Congress on Economics, Administration and Technology",
      altSgi: "Research Management System",
      footerMeta: "Résumé for general use · 2026"
    }
  };

  var root = document.documentElement;
  var btnEs = document.getElementById("btn-es");
  var btnEn = document.getElementById("btn-en");
  var btnLight = document.getElementById("btn-light");
  var btnDark = document.getElementById("btn-dark");
  var metaDesc = document.querySelector('meta[name="description"]');
  var currentTheme = "light";

  function applyTheme(theme, persist) {
    currentTheme = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", currentTheme);
    if (persist !== false) {
      try { localStorage.setItem("cv-theme", currentTheme); } catch (e) {}
    }
    if (btnLight) btnLight.setAttribute("aria-pressed", currentTheme === "light" ? "true" : "false");
    if (btnDark) btnDark.setAttribute("aria-pressed", currentTheme === "dark" ? "true" : "false");
  }

  function applyLang(lang) {
    var pack = dict[lang] || dict.es;
    var active = pack === dict.en ? "en" : "es";
    root.setAttribute("data-lang", active);
    root.setAttribute("lang", active);
    document.title = pack.docTitle;
    if (metaDesc) metaDesc.setAttribute("content", pack.metaDesc);
    try { localStorage.setItem("cv-lang", active); } catch (e) {}
    if (btnEs) btnEs.setAttribute("aria-pressed", active === "es" ? "true" : "false");
    if (btnEn) btnEn.setAttribute("aria-pressed", active === "en" ? "true" : "false");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (pack[key] != null) el.textContent = pack[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (pack[key] != null) el.innerHTML = pack[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (pack[key] != null) el.setAttribute("aria-label", pack[key]);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (pack[key] != null) el.setAttribute("alt", pack[key]);
    });
  }

  var savedTheme = "light";
  var savedLang = "es";
  try {
    savedTheme = localStorage.getItem("cv-theme") || "light";
    savedLang = localStorage.getItem("cv-lang") || "es";
  } catch (e) {}

  applyTheme(savedTheme === "dark" ? "dark" : "light");
  applyLang(savedLang === "en" ? "en" : "es");

  if (btnLight) btnLight.addEventListener("click", function () { applyTheme("light"); });
  if (btnDark) btnDark.addEventListener("click", function () { applyTheme("dark"); });
  if (btnEs) btnEs.addEventListener("click", function () { applyLang("es"); });
  if (btnEn) btnEn.addEventListener("click", function () { applyLang("en"); });

  var toolbar = document.querySelector(".toolbar");
  var reduceMotion = false;
  try { reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  function fadeToolbar() {
    if (!toolbar || reduceMotion) return;
    if (toolbar.matches(":hover")) {
      toolbar.style.opacity = "1";
      return;
    }
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    var t = Math.max(0, Math.min(1, y / 240));
    toolbar.style.opacity = String(1 - t * 0.84);
  }

  if (toolbar && !reduceMotion) {
    window.addEventListener("scroll", fadeToolbar, { passive: true });
    toolbar.addEventListener("mouseenter", function () { toolbar.style.opacity = "1"; });
    toolbar.addEventListener("mouseleave", fadeToolbar);
    fadeToolbar();
  }

  window.addEventListener("beforeprint", function () {
    root.setAttribute("data-theme", "light");
  });
  window.addEventListener("afterprint", function () {
    root.setAttribute("data-theme", currentTheme);
  });
})();
