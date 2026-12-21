export interface Project {
  id: string;
  title: string;
  description: {
    de: string;
    en: string;
    fr: string;
    ar: string;
  };
  tags: string[];
  github?: string;
  demo?: string;
  featured: boolean;
  category: "ai" | "fullstack" | "security" | "ml" | "saas";
}

export const projects: Project[] = [
  {
    id: "prompttoinvoice",
    title: "PromptToInvoice",
    description: {
      de: "E-Rechnungen aus einem Satz: Man schreibt oder sagt, was man gemacht hat, und bekommt ein geprüftes ZUGFeRD-PDF und eine XRechnung. Ein lokales LLM (Ollama) auf dem eigenen Server liest den Satz aus, whisper.cpp macht aus Sprache Text. Kundendaten verlassen den Server nie und landen nicht auf der Platte. Die Rechnung selbst entsteht ohne KI: Beträge und Steuern werden nachgerechnet, fehlende Angaben gezielt erfragt und das Ergebnis mit den offiziellen KoSIT-Regeln und veraPDF geprüft. Dazu eigenes Logo, Warteschlange mit Live-Fortschritt, Oberfläche in fünf Sprachen. Spring Boot 3.5 (Java 21) mit Mustang, Vue 3, über 2.800 automatisierte Tests inklusive Playwright.",
      en: "E-invoices from a single sentence: you type or say what you did and get a validated ZUGFeRD PDF and an XRechnung. A local LLM (Ollama) on my own server reads the sentence, whisper.cpp turns speech into text. Customer data never leaves the server and never touches the disk. The invoice itself is built without AI: amounts and taxes are recalculated, missing details are asked for, and the result is checked against the official KoSIT rules and veraPDF. Plus your own logo, a queue with live progress and a UI in five languages. Spring Boot 3.5 (Java 21) with Mustang, Vue 3, more than 2,800 automated tests including Playwright.",
      fr: "Des factures électroniques à partir d’une phrase : on écrit ou on dit ce qu’on a fait et on obtient un PDF ZUGFeRD et une XRechnung validés. Un LLM local (Ollama) sur mon propre serveur lit la phrase, whisper.cpp transforme la voix en texte. Les données clients ne quittent jamais le serveur et ne sont jamais écrites sur disque. La facture elle-même est produite sans IA : montants et taxes sont recalculés, les informations manquantes sont demandées et le résultat est vérifié avec les règles officielles KoSIT et veraPDF. S’y ajoutent son propre logo, une file d’attente avec progression en direct et une interface en cinq langues. Spring Boot 3.5 (Java 21) avec Mustang, Vue 3, plus de 2 800 tests automatisés dont Playwright.",
      ar: "فواتير إلكترونية من جملة واحدة: تكتب أو تقول ما أنجزته فتحصل على ملف PDF بصيغة ZUGFeRD وعلى XRechnung بعد التحقق منهما. يقرأ نموذج لغوي محلي (Ollama) على خادمي الخاص الجملة، ويحوّل whisper.cpp الكلام إلى نص. لا تغادر بيانات العملاء الخادم أبدًا ولا تُكتب على القرص. أما الفاتورة نفسها فتُنشأ دون ذكاء اصطناعي: تُعاد حساب المبالغ والضرائب، ويُسأل عن البيانات الناقصة، ويُتحقق من النتيجة بقواعد KoSIT الرسمية وveraPDF. بالإضافة إلى شعار خاص وطابور انتظار مع عرض مباشر للتقدم وواجهة بخمس لغات. Spring Boot 3.5 (Java 21) مع Mustang وVue 3، وأكثر من 2800 اختبار آلي من بينها Playwright.",
    },
    tags: ["Java 21", "Spring Boot", "Ollama (local LLM)", "whisper.cpp", "XRechnung / ZUGFeRD", "Vue 3", "TypeScript", "Docker", "Playwright"],
    demo: "https://prompttoinvoice.omarfourati.de/",
    featured: true,
    category: "ai",
  },
  {
    id: "daftar",
    title: "Daftar",
    description: {
      de: "Termin- und Praxisverwaltung für Arztpraxen aller Fachrichtungen in Tunesien, auf Französisch und Arabisch (RTL) und als installierbare PWA. Doppelbuchungen schließt die Datenbank selbst aus (PostgreSQL-Exclusion-Constraints); jede Praxis bekommt eine eigene Subdomain mit Online-Terminbuchung samt Schutz vor Spam-Buchungen. Dazu Telefon-Schnellbuchung, Wartezimmer mit automatischem „nächster Patient“ und Aufrufbildschirm, Patientenkartei mit Nichterscheinen-Zähler, Kasse mit Tagesabschluss, Erinnerungstexte für WhatsApp und SMS sowie Excel/CSV-Import mit frei einstellbarer Spaltenzuordnung. Mandantenfähiges FastAPI-Backend, SvelteKit-Frontend, über 1.700 automatisierte Tests inklusive Playwright und axe.",
      en: "Appointment and practice management for medical practices of all specialties in Tunisia, in French and Arabic (RTL) and as an installable PWA. The database itself rules out double bookings (PostgreSQL exclusion constraints); every practice gets its own subdomain with online booking and protection against spam bookings. Plus quick phone booking, a waiting room with an automatic “next patient” and a call screen, patient records with a no-show counter, a cash desk with daily closing, reminder texts for WhatsApp and SMS, and Excel/CSV import with user-defined column mapping. Multi-tenant FastAPI backend, SvelteKit frontend, more than 1,700 automated tests including Playwright and axe.",
      fr: "Gestion des rendez-vous et du cabinet pour les médecins de toutes spécialités en Tunisie, en français et en arabe (RTL) et en PWA installable. La base de données exclut elle-même les doubles réservations (contraintes d’exclusion PostgreSQL) ; chaque cabinet a son propre sous-domaine avec prise de rendez-vous en ligne protégée contre les réservations abusives. S’y ajoutent la prise de rendez-vous rapide par téléphone, une salle d’attente avec « patient suivant » automatique et écran d’appel, un dossier patient avec compteur d’absences, une caisse avec clôture journalière, des rappels prêts à envoyer par WhatsApp et SMS et l’import Excel/CSV avec correspondance des colonnes au choix. Backend FastAPI multi-cabinets, frontend SvelteKit, plus de 1 700 tests automatisés dont Playwright et axe.",
      ar: "إدارة المواعيد والعيادة للأطباء من جميع الاختصاصات في تونس، بالفرنسية والعربية (من اليمين إلى اليسار) وكتطبيق PWA قابل للتثبيت. قاعدة البيانات نفسها تمنع الحجز المزدوج (قيود الاستبعاد في PostgreSQL)، ولكل عيادة نطاق فرعي خاص بها للحجز عبر الإنترنت مع حماية من الحجوزات المزعجة. بالإضافة إلى الحجز السريع عبر الهاتف، وقاعة انتظار تحدد «المريض التالي» تلقائيًا مع شاشة نداء، وملف المريض مع عدّاد الغيابات، وصندوق مع إقفال يومي، ونصوص تذكير جاهزة لواتساب والرسائل القصيرة، واستيراد ملفات Excel/CSV مع ربط الأعمدة حسب الاختيار. واجهة خلفية FastAPI متعددة العيادات، وواجهة أمامية SvelteKit، وأكثر من 1700 اختبار آلي من بينها Playwright وaxe.",
    },
    tags: ["Python", "FastAPI", "PostgreSQL", "SvelteKit", "Svelte 5", "PWA", "Tailwind CSS", "Docker", "Playwright"],
    github: "https://github.com/omarfourati-dev/daftar",
    demo: "https://daftar.omarfourati.de/",
    featured: true,
    category: "saas",
  },
  {
    id: "paint-ball-game",
    title: "Paint-Ball Game",
    description: {
      de: "Aktuelles Projekt: Online-Multiplayer-Paintball direkt im Browser – server-autoritativer C#/.NET-Gameserver über WSS, eigener WebGL2-Client mit Client-Side-Prediction, Bots, Matchmaking (MMR), mehreren Spielmodi und Progression.",
      en: "Current project: online multiplayer paintball right in the browser – server-authoritative C#/.NET game server over WSS, custom WebGL2 client with client-side prediction, bots, matchmaking (MMR), multiple game modes, and progression.",
      fr: "Projet actuel : paintball multijoueur en ligne directement dans le navigateur – serveur de jeu C#/.NET autoritaire via WSS, client WebGL2 maison avec prédiction côté client, bots, matchmaking (MMR), plusieurs modes de jeu et progression.",
      ar: "مشروع حالي: لعبة بينت بول جماعية عبر الإنترنت مباشرة في المتصفح – خادم ألعاب C#/.NET موثوق عبر WSS وعميل WebGL2 مخصص مع التنبؤ من جانب العميل وروبوتات ونظام مطابقة (MMR) وأوضاع لعب متعددة ونظام تقدّم.",
    },
    tags: ["C#", ".NET 10", "ASP.NET Core", "WebSockets", "WebGL2", "JavaScript", "Unity", "Docker", "GitHub Actions"],
    github: "https://github.com/omarfourati-dev/paint-ball-game",
    demo: "https://paint-ball-game.omarfourati.de/",
    featured: true,
    category: "fullstack",
  },
  {
    id: "kibuka",
    title: "Kibuka",
    description: {
      de: "Mehrsprachige KI-Kinderbücher: Jeden Morgen erzeugt ein Hintergrund-Job automatisch ein neues Buch – Geschichte mit GPT-4.1, zweistufige Kindersicherheitsprüfung (OpenAI Moderation plus LLM-Urteil), Übersetzung ins Arabische, Französische und Englische, Illustrationen mit gpt-image-1 und Vorlese-Audio pro Seite und Sprache mit Wort-Zeitmarken (Google TTS) fürs Mitlesen. FastAPI in hexagonaler Architektur, React, PostgreSQL, ARQ-Worker, selbst gehosteter S3-Speicher und ein Tagesbudget für KI-Kosten.",
      en: "Multilingual AI children's books: every morning a background job generates a new book – story with GPT-4.1, two-stage child-safety check (OpenAI Moderation plus an LLM verdict), translation into Arabic, French and English, illustrations with gpt-image-1 and read-aloud audio per page and language with word timestamps (Google TTS) for follow-along reading. FastAPI with hexagonal architecture, React, PostgreSQL, ARQ worker, self-hosted S3 storage and a daily AI cost budget.",
      fr: "Livres pour enfants multilingues générés par IA : chaque matin, une tâche de fond crée un nouveau livre – histoire avec GPT-4.1, double contrôle de sécurité pour enfants (OpenAI Moderation et verdict d’un LLM), traduction en arabe, français et anglais, illustrations avec gpt-image-1 et audio par page et par langue avec horodatage des mots (Google TTS) pour suivre la lecture. FastAPI en architecture hexagonale, React, PostgreSQL, worker ARQ, stockage S3 auto-hébergé et budget quotidien pour les coûts d’IA.",
      ar: "كتب أطفال متعددة اللغات بالذكاء الاصطناعي: كل صباح تُنشئ مهمة في الخلفية كتابًا جديدًا تلقائيًا – قصة بواسطة GPT-4.1، وفحص أمان مزدوج للأطفال (OpenAI Moderation وحكم من نموذج لغوي)، وترجمة إلى العربية والفرنسية والإنجليزية، ورسوم بواسطة gpt-image-1، وتسجيل صوتي لكل صفحة ولغة مع توقيت الكلمات (Google TTS) لمتابعة القراءة. FastAPI بمعمارية سداسية، وReact، وPostgreSQL، وعامل ARQ، وتخزين S3 مستضاف ذاتيًا، وميزانية يومية لتكاليف الذكاء الاصطناعي.",
    },
    tags: ["FastAPI", "React", "PostgreSQL", "OpenAI API", "Google Cloud TTS", "Redis / ARQ", "Docker", "Playwright"],
    github: "https://github.com/omarfourati-dev/Kibuka",
    demo: "https://kibuka.omarfourati.de/",
    featured: true,
    category: "ai",
  },
  {
    id: "redefluss",
    title: "Redefluss",
    description: {
      de: "Persönlicher KI-Sprechtrainer für Deutsch: Man spricht, ein KI-Coach korrigiert und antwortet mit Stimme, wiederkehrende Fehler landen im Fehler-Gedächtnis. Dazu Wortschatz mit Wiederholung nach SM-2, Aussprache-Bewertung pro Wort und Laut (Azure Speech) und ein Live-Vorstellungsgespräch in Echtzeit (OpenAI Realtime über WebRTC) mit Bericht. Aufnahmen werden nie gespeichert. Kotlin/Ktor-Backend mit PostgreSQL, Svelte-5-Frontend als PWA, Kostenbremsen und Monitoring.",
      en: "Personal AI speaking coach for German: you speak, an AI coach corrects you and replies with a voice, recurring mistakes go into a mistake memory. Plus vocabulary with SM-2 spaced repetition, pronunciation scoring per word and sound (Azure Speech) and a live job interview in real time (OpenAI Realtime over WebRTC) with a report. Recordings are never stored. Kotlin/Ktor backend with PostgreSQL, Svelte 5 frontend as a PWA, cost limits and monitoring.",
      fr: "Coach vocal personnel en allemand basé sur l'IA : on parle, un coach IA corrige et répond à voix haute, les erreurs récurrentes sont gardées en mémoire. S'y ajoutent un vocabulaire avec répétition espacée SM-2, l'évaluation de la prononciation par mot et par son (Azure Speech) et un entretien d'embauche en temps réel (OpenAI Realtime via WebRTC) avec rapport. Les enregistrements ne sont jamais stockés. Backend Kotlin/Ktor avec PostgreSQL, frontend Svelte 5 en PWA, plafonds de coûts et monitoring.",
      ar: "مدرّب شخصي للتحدث بالألمانية بالذكاء الاصطناعي: تتحدث فيصحح المدرب أخطاءك ويرد بصوت، وتُحفظ الأخطاء المتكررة في ذاكرة الأخطاء. بالإضافة إلى مفردات مع تكرار متباعد (SM-2)، وتقييم النطق لكل كلمة وصوت (Azure Speech)، ومقابلة عمل مباشرة في الوقت الفعلي (OpenAI Realtime عبر WebRTC) مع تقرير. لا يتم حفظ التسجيلات أبدًا. واجهة خلفية Kotlin/Ktor مع PostgreSQL، وواجهة أمامية Svelte 5 كتطبيق PWA، مع حدود للتكاليف ومراقبة.",
    },
    tags: ["Kotlin", "Ktor", "Svelte 5", "PostgreSQL", "OpenAI Realtime", "WebRTC", "Azure Speech", "PWA", "Playwright"],
    github: "https://github.com/omarfourati-dev/Redefluss",
    demo: "https://redefluss.omarfourati.de/",
    featured: true,
    category: "ai",
  },
  {
    id: "briefklar",
    title: "Briefklar",
    description: {
      de: "Erklärt deutsche Behördenbriefe in einfacher Sprache auf Deutsch, Englisch, Französisch und Arabisch – mit Frist als Kalendereintrag, Checkliste und Antwort-Entwurf. Texterkennung (Tesseract) und das Schwärzen persönlicher Daten laufen auf dem Server, bevor die KI den Text sieht; eine Vorschau zeigt exakt, was gesendet wird. Go-Backend mit Standardbibliothek, Angular-Frontend mit Signals, Playwright-Tests in der CI.",
      en: "Explains German authority letters in plain language in German, English, French and Arabic – with the deadline as a calendar file, a checklist and a reply draft. OCR (Tesseract) and redaction of personal data run on the server before the AI sees the text; a preview shows exactly what is sent. Go backend on the standard library, Angular frontend with signals, Playwright tests in CI.",
      fr: "Explique les courriers administratifs allemands en langage simple, en allemand, anglais, français et arabe – avec l'échéance en fichier calendrier, une checklist et un brouillon de réponse. La reconnaissance de texte (Tesseract) et le masquage des données personnelles se font sur le serveur avant que l'IA ne voie le texte ; un aperçu montre exactement ce qui est envoyé. Backend Go avec la bibliothèque standard, frontend Angular avec signals, tests Playwright en CI.",
      ar: "يشرح رسائل الجهات الحكومية الألمانية بلغة بسيطة بالألمانية والإنجليزية والفرنسية والعربية، مع الموعد النهائي كملف تقويم وقائمة مهام ومسودة رد. يتم التعرف على النص (Tesseract) وإخفاء البيانات الشخصية على الخادم قبل أن يرى الذكاء الاصطناعي النص، وتعرض معاينة ما يُرسل بالضبط. واجهة خلفية بلغة Go بالمكتبة القياسية، وواجهة أمامية Angular مع Signals، واختبارات Playwright في CI.",
    },
    tags: ["Go", "Angular", "TypeScript", "PostgreSQL", "Tesseract OCR", "OpenAI API", "Docker", "Playwright"],
    github: "https://github.com/omarfourati-dev/Briefklar",
    demo: "https://briefklar.omarfourati.de/",
    featured: true,
    category: "ai",
  },
  {
    id: "belegfluss",
    title: "Belegfluss",
    description: {
      de: "KI-Rechnungseingang für kleine Firmen: E-Rechnungen (XRechnung, ZUGFeRD) werden exakt ohne KI übernommen, PDFs und Scans liest ein LLM per Spring AI direkt in typisierte Java-Records aus. Automatische Prüfungen erkennen Dubletten, Rechenfehler und geänderte IBANs. Freigabe nach dem Vier-Augen-Prinzip (Spring Security, JWT, Rollen), Audit-Trail, DATEV-CSV-Export und Vue-3-Oberfläche mit Live-Status.",
      en: "AI invoice inbox for small businesses: e-invoices (XRechnung, ZUGFeRD) are taken over exactly without AI, PDFs and scans are read by an LLM into typed Java records via Spring AI. Automatic checks catch duplicates, calculation errors and changed IBANs. Four-eyes approval (Spring Security, JWT, roles), audit trail, DATEV-style CSV export and a Vue 3 UI with live status.",
      fr: "Boîte de réception de factures avec IA : les factures électroniques (XRechnung, ZUGFeRD) sont reprises exactement sans IA, les PDF et scans sont lus par un LLM en records Java typés via Spring AI. Des contrôles automatiques détectent doublons, erreurs de calcul et IBAN modifiés. Validation selon le principe des quatre yeux (Spring Security, JWT, rôles), piste d'audit, export CSV type DATEV et interface Vue 3 avec statut en direct.",
      ar: "صندوق وارد للفواتير بالذكاء الاصطناعي للشركات الصغيرة: تُقرأ الفواتير الإلكترونية (XRechnung وZUGFeRD) بدقة دون ذكاء اصطناعي، ويستخرج نموذج لغوي ملفات PDF والمستندات الممسوحة إلى Java Records عبر Spring AI، وتكتشف الفحوصات التلقائية الفواتير المكررة وأخطاء الحساب وتغيّر الـ IBAN. موافقة بمبدأ العيون الأربع (Spring Security وJWT والأدوار) وسجل تدقيق وتصدير CSV بأسلوب DATEV وواجهة Vue 3 بحالة مباشرة.",
    },
    tags: ["Java 21", "Spring Boot", "Spring AI", "Spring Security", "PostgreSQL", "Vue 3", "TypeScript", "Testcontainers", "Docker"],
    github: "https://github.com/omarfourati-dev/belegfluss",
    demo: "https://belegfluss.omarfourati.de/",
    featured: true,
    category: "ai",
  },
  {
    id: "trading-bot",
    title: "Trading-Bot",
    description: {
      de: "Produktionsreifes algorithmisches Handelssystem mit Machine Learning, technischer Analyse, Backtesting und Live-Marktüberwachung via MetaTrader5.",
      en: "Production-grade algorithmic trading system combining ML predictions, technical analysis, backtesting, and live market monitoring via MetaTrader5.",
      fr: "Système de trading algorithmique de production combinant ML, analyse technique, backtesting et surveillance du marché en direct via MetaTrader5.",
      ar: "نظام تداول خوارزمي متكامل يجمع تعلم الآلة والتحليل التقني والاختبار التاريخي ومراقبة السوق المباشرة.",
    },
    tags: ["Python", "TensorFlow", "PyTorch", "XGBoost", "MetaTrader5", "Dash", "PostgreSQL", "LangChain", "Telegram"],
    featured: true,
    category: "ml",
  },
  {
    id: "kerchat",
    title: "Echtzeit-Chat",
    description: {
      de: "Internes Projekt der KERAVONOS GmbH: Echtzeit-Chat-Plattform (Slack-Clone) mit OAuth-Authentifizierung, WebSockets, Multi-Channel-Support und Direktnachrichten.",
      en: "Internal project for KERAVONOS GmbH: real-time chat platform (Slack clone) with OAuth authentication, WebSockets, multi-channel support, and direct messaging.",
      fr: "Projet interne de KERAVONOS GmbH : plateforme de chat en temps réel (clone Slack) avec authentification OAuth, WebSockets, support multi-canal et messagerie directe.",
      ar: "مشروع داخلي لشركة KERAVONOS GmbH: منصة دردشة فورية مع مصادقة OAuth ودعم متعدد القنوات والرسائل المباشرة.",
    },
    tags: ["Vue 3", "FastAPI", "WebSockets", "TypeScript", "Tailwind", "Google OAuth", "MariaDB"],
    featured: true,
    category: "fullstack",
  },
  {
    id: "pronto",
    title: "Pronto",
    description: {
      de: "Internes Projekt der KERAVONOS GmbH: B2B Sales Intelligence Platform, die automatisierte Intent-Signale aus öffentlichen Quellen aggregiert und KI-personalisierte Outreach-Nachrichten generiert.",
      en: "Internal project for KERAVONOS GmbH: B2B sales intelligence platform that aggregates automated intent signals from public sources and generates AI-personalized outreach messages.",
      fr: "Projet interne de KERAVONOS GmbH : plateforme de sales intelligence B2B qui agrège des signaux d'intention et génère des messages de prospection personnalisés par IA.",
      ar: "مشروع داخلي لشركة KERAVONOS GmbH: منصة ذكاء مبيعات B2B تجمع إشارات النية وتولد رسائل تواصل مخصصة بالذكاء الاصطناعي.",
    },
    tags: ["Vue 3", "FastAPI", "OpenAI", "TypeScript", "Tailwind", "Playwright", "MariaDB"],
    demo: "https://pronto.keravonos.com/",
    featured: true,
    category: "saas",
  },
  {
    id: "rentgate",
    title: "rentgate",
    description: {
      de: "Projekt der KERAVONOS GmbH: digitale Vermietungs- und Buchungssoftware für Verleiher, mit der sich Mietobjekte, Verfügbarkeiten und Buchungen zentral verwalten und automatisieren lassen.",
      en: "KERAVONOS GmbH project: digital rental and booking software for landlords that centralizes and automates the management of rental units, availability, and bookings.",
      fr: "Projet de KERAVONOS GmbH : logiciel de location et de réservation numérique pour les loueurs, qui centralise et automatise la gestion des biens, des disponibilités et des réservations.",
      ar: "مشروع لشركة KERAVONOS GmbH: برنامج تأجير وحجز رقمي للمؤجرين يوحّد ويؤتمت إدارة الوحدات المؤجّرة والتوافر والحجوزات.",
    },
    tags: ["Vue 3", "FastAPI", "TypeScript", "Tailwind", "MariaDB"],
    demo: "https://rentgate.de/",
    featured: true,
    category: "fullstack",
  },
  {
    id: "private-key-manager",
    title: "Private-Key-Manager",
    description: {
      de: "Enterprise-PWA für sicheres Passwort-Management mit client-seitiger AES-256-GCM Verschlüsselung, Zero-Knowledge-Architektur und Docker-Deployment.",
      en: "Enterprise PWA for secure credential management with client-side AES-256-GCM encryption, zero-knowledge architecture, and Docker deployment.",
      fr: "PWA entreprise pour la gestion sécurisée des identifiants avec chiffrement AES-256-GCM côté client et architecture zéro-connaissance.",
      ar: "تطبيق PWA لإدارة كلمات المرور مع تشفير AES-256-GCM من جانب العميل وبنية عدم المعرفة.",
    },
    tags: ["React", "Node.js", "AES-256-GCM", "Docker", "Nginx", "PostgreSQL", "JWT"],
    github: "https://github.com/omarfourati-dev/private-key-and-account-manager",
    demo: "https://securevault.omarfourati.de/",
    featured: true,
    category: "security",
  },
  {
    id: "ki-sport-prognose",
    title: "KI-Sport-Prognose",
    description: {
      de: "Aktuelles Projekt: KI-gestützte Fußballprognosen mit mehreren LLM-Modellen und Konsens-System für Ligaspiele.",
      en: "Current project: AI-powered football predictions using multiple LLM models with a consensus system for league matches.",
      fr: "Projet actuel : prédictions football alimentées par IA avec plusieurs modèles LLM.",
      ar: "مشروع حالي: توقعات كرة القدم بالذكاء الاصطناعي مع نظام إجماع متعدد النماذج.",
    },
    tags: ["Next.js 15", "TypeScript", "PostgreSQL", "Prisma", "Docker"],
    demo: "https://ki-fussball-prognosen.de/",
    featured: true,
    category: "ai",
  },
  {
    id: "plan-your-idea",
    title: "DayFlow",
    description: {
      de: "Aktuelles Projekt: Produktivitäts-App mit täglicher/wöchentlicher Aufgabenplanung, Ideen-Board (Masonry-Layout) und Link-Sammlung mit Open-Graph-Vorschauen.",
      en: "Current project: productivity app with daily/weekly task planning, idea board (masonry layout), and link collection with Open Graph previews.",
      fr: "Projet actuel : application de productivité avec planification, tableau d'idées et collection de liens avec aperçus Open Graph.",
      ar: "مشروع حالي: تطبيق إنتاجية مع تخطيط المهام ولوحة أفكار وجمع الروابط.",
    },
    tags: ["Next.js", "Supabase", "TypeScript", "Zustand", "dnd-kit", "Playwright"],
    demo: "https://tnt.sg-digital.de/",
    featured: true,
    category: "fullstack",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
