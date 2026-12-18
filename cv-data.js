/**
 * Source unique de vérité pour le contenu du CV.
 * Complétez `identity` dès que vous avez le nom et les coordonnées exactes,
 * ou utilisez le panneau "Personnaliser l'en-tête" directement sur la page.
 */
window.CV_DATA = {
  identity: {
    fullName: "Magatte Diaw",
    fallbackName: "Magatte Diaw",
    monogram: "MD",
    roleTitle: "Comptable Junior | Gestionnaire | Commerciale | Comptabilité · Finance",
    location: "Dakar - Touba, Sénégal",
    email: "msdiaw34@gmail.com",
    phone: "+221 77 458 51 69",
    linkedin: "https://www.linkedin.com/in/magatte-diaw-79396037b",
    portrait: "./assets/magatte-diaw-portrait.jpg",
    availabilityBadge: "Licence 3 Finance & Comptabilité · En poste"
  },
  hero: {
    eyebrow: "Dossier Professionnel — Édition 2026",
    headlineLine1: "Rigueur comptable,",
    headlineLine2: "maîtrise des flux",
    headlineLine3: "& vision opérationnelle.",
    summary:
      "Étudiante en Licence 3 Sciences Économiques et de Gestion (spécialisation Finance et Comptabilité à l’Université numérique Cheikh Hamidou Kane, ex-UVS), je combine une pratique quotidienne de la comptabilité sous SAGE, du suivi de caisse, de la gestion des stocks et des missions commerciales avec une approche agile de la gestion de projet et des solutions SaaS.",
    highlights: [
      {
        index: "01",
        label: "Poste actuel",
        value: "Comptable & Commerciale — COSMAKEUP",
        meta: "Depuis août 2024"
      },
      {
        index: "02",
        label: "Parcours académique",
        value: "L3 Finance & Comptabilité",
        meta: "Université Cheikh Hamidou Kane (ex-UVS)"
      },
      {
        index: "03",
        label: "Environnement outils",
        value: "SAGE · Odoo · Excel · Word",
        meta: "SAGE au quotidien · Formation SaaS en cours"
      },
      {
        index: "04",
        label: "Langues pratiquées",
        value: "FR · WO · PU (Courant) · EN (B2)",
        meta: "Communication multiculturelle"
      }
    ]
  },
  experiences: [
    {
      id: "cosmakeup",
      index: "01",
      role: "Comptable & Commerciale",
      company: "COSMAKEUP",
      type: "Poste actuel · Comptabilité, Caisse & Commercial",
      period: "Août 2024 — Aujourd’hui",
      location: "Entreprise",
      summary:
        "Tenue quotidienne de la comptabilité sous SAGE, contrôle de caisse et conduite de missions commerciales en parallèle de l’activité financière.",
      tasks: [
        "Classer et suivre rigoureusement les opérations et les pièces comptables.",
        "Suivre quotidiennement les recettes, les dépenses et les opérations courantes.",
        "Tenir la caisse et contrôler régulièrement les mouvements de caisse.",
        "Utiliser SAGE au quotidien pour les activités comptables.",
        "Assurer des missions commerciales en parallèle de la comptabilité."
      ],
      tags: ["Comptabilité générale", "SAGE", "Contrôle de caisse", "Missions commerciales"]
    },
    {
      id: "batiment-plus",
      index: "02",
      role: "Gestionnaire de stock",
      company: "BÂTIMENT PLUS",
      type: "Logistique & Approvisionnement",
      period: "Novembre 2023 — Juillet 2024",
      location: "Entreprise",
      summary:
        "Fiabilisation des mouvements physiques et documentaires de marchandises, et pilotage des commandes d’approvisionnement.",
      tasks: [
        "Suivre précisément les entrées et sorties de marchandises.",
        "Contrôler et mettre à jour en continu les mouvements de stock.",
        "Organiser et classer les informations liées aux stocks.",
        "Passer et suivre les commandes de stock."
      ],
      tags: ["Entrées & sorties", "Mouvements de stock", "Classement", "Commandes de stock"]
    },
    {
      id: "seen-cafe",
      index: "03",
      role: "Cheffe de projet",
      company: "SEEN CAFÉ TOUBA HAMZA",
      type: "Projet associatif · Commercial & Opérations",
      period: "Expérience associative",
      location: "Projet collectif",
      summary:
        "Coordination des équipes, pilotage des opérations commerciales et déploiement de la communication du projet.",
      tasks: [
        "Coordonner les équipes et répartir les tâches.",
        "Piloter les opérations commerciales et le suivi des ventes.",
        "Déployer la communication et la promotion du projet."
      ],
      tags: ["Gestion de projet", "Coordination d’équipe", "Opérations commerciales", "Communication"]
    }
  ],
  education: [
    {
      index: "A",
      period: "En cours",
      title: "Licence 3 Sciences Économiques et de Gestion",
      institution: "Université Cheikh Hamidou Kane (ex-UVS)",
      focus: "Spécialisation : Finance et Comptabilité",
      description:
        "Approfondissement de l’analyse financière, des normes comptables, du contrôle de gestion et de l’économie d’entreprise."
    },
    {
      index: "B",
      period: "2022 – 2023",
      title: "Formation complémentaire en Gestion et Comptabilité",
      institution: "Formation complémentaire",
      focus: "Pratique comptable & gestion opérationnelle",
      description:
        "Consolidation des méthodes de tenue comptable, suivi administratif, contrôle budgétaire et structuration des dossiers financiers."
    },
    {
      index: "C",
      period: "En cours",
      title: "Formation SaaS",
      institution: "Formation professionnelle",
      focus: "Création et développement de solutions SaaS",
      description:
        "Acquisition de compétences orientées produit digital, automatisation des processus métiers et conception de solutions logicielles en ligne."
    }
  ],
  skills: [
    {
      category: "finance",
      categoryLabel: "Comptabilité & Gestion",
      code: "FIN—01",
      items: [
        { name: "Comptabilité générale", detail: "Saisie, imputation et suivi des opérations courantes" },
        { name: "Gestion & contrôle de caisse", detail: "Tenue de caisse, recettes, dépenses et contrôles réguliers" },
        { name: "Gestion administrative", detail: "Classement et traçabilité rigoureuse des pièces comptables" },
        { name: "Gestion des stocks", detail: "Entrées/sorties, mouvements et commandes de stock" }
      ]
    },
    {
      category: "tools",
      categoryLabel: "Outils & Logiciels de Gestion",
      code: "SYS—02",
      items: [
        { name: "SAGE (utilisation quotidienne)", detail: "Outil principal de tenue comptable et de suivi des opérations" },
        { name: "Odoo", detail: "Logiciel de gestion intégrée, suivi comptable et stocks" },
        { name: "Microsoft Excel", detail: "Tableaux de suivi, contrôles de caisse et états financiers" },
        { name: "Microsoft Word", detail: "Rédaction professionnelle et mise en forme documentaire" }
      ]
    },
    {
      category: "project",
      categoryLabel: "Gestion de Projet & Commercial",
      code: "PRJ—03",
      items: [
        { name: "Gestion de projet", detail: "Coordination des équipes et répartition des tâches" },
        { name: "Vente & relation commerciale", detail: "Missions commerciales, suivi des ventes et relation client" },
        { name: "Suivi opérationnel", detail: "Pilotage des opérations et de l’exécution au quotidien" },
        { name: "Communication", detail: "Déploiement de la promotion et alignement des intervenants" }
      ]
    },
    {
      category: "digital",
      categoryLabel: "Entrepreneuriat & Digital",
      code: "DIG—04",
      items: [
        { name: "Solutions SaaS", detail: "Formation en création et développement de solutions SaaS" },
        { name: "Vente en ligne", detail: "Suivi des ventes et dynamique e-commerce" },
        { name: "Digitalisation des process", detail: "Appétence pour les outils modernes de gestion" },
        { name: "Esprit entrepreneurial", detail: "Autonomie, initiative et orientation résultats" }
      ]
    }
  ],
  languages: [
    { name: "Français", level: "Courant", levelBars: 4, note: "Langue de travail & rédaction financière" },
    { name: "Wolof", level: "Courant", levelBars: 4, note: "Négociation terrain & coordination locale" },
    { name: "Pulaar", level: "Courant", levelBars: 4, note: "Communication fluide & relationnel" },
    { name: "Anglais", level: "Niveau B2", levelBars: 3, note: "Compréhension professionnelle & documentation" }
  ],
  qualities: [
    "Rigoureuse",
    "Pragmatique",
    "Polyvalente",
    "Autonome",
    "Organisée",
    "Capacité d’adaptation",
    "Esprit entrepreneurial"
  ],
  interests: [
    { title: "Entrepreneuriat", detail: "Initiative commerciale & création de valeur" },
    { title: "Vente en ligne", detail: "Acquisition digitale & relation client" },
    { title: "Digital & Technologies", detail: "Outils SaaS & modernisation des process" },
    { title: "Finance & Gestion", detail: "Performance économique & pilotage" }
  ]
};
