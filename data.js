const PORTFOLIO_DATA = {
  experiences: [
    {
      date: "01/08/2026 – 01/10/2026",
      company: "Attijari Bank",
      title: "Infrastructure réseau bancaire et Business Intelligence",
      github: "https://github.com/koussayFaidi2003/AttijariStage2026.git",
      pdf: "pdfs/stage4eme.pdf",
      points: [
        "Conception et simulation d’une architecture réseau multi-sites sécurisée sous GNS3, avec routage OSPF, tunnels ADVPN et pare-feux FortiGate.",
        "Mise en place d’une chaîne décisionnelle : collecte, transformation des données, entrepôt de données et création de tableaux de bord interactifs Power BI avec KPI et mesures DAX.",
        "Développement d’un portail web de supervision avec interface interactive et fonctionnalités d’accessibilité, notamment le contrôle par les mains (Hand Control).",
        "Utilisation de Docker pour la conteneurisation et le déploiement des composants de la solution."
      ],
      tags: ["GNS3", "OSPF / ADVPN", "FortiGate", "ETL & DW", "Power BI & DAX", "Hand Control", "Docker"],
      en: {
        title: "Banking Network Infrastructure & Business Intelligence",
        points: [
          "Designed and simulated a secure multi-site network architecture in GNS3 with OSPF routing, ADVPN tunnels, and FortiGate firewalls.",
          "Built an end-to-end BI pipeline: data collection, ETL transformation, Data Warehouse, and interactive Power BI dashboards with KPIs and DAX measures.",
          "Developed a web monitoring portal with an interactive interface and accessibility features, including Hand Control gesture navigation.",
          "Used Docker to containerize and deploy the solution components."
        ],
        tags: ["GNS3", "OSPF / ADVPN", "FortiGate", "ETL & DW", "Power BI & DAX", "Hand Control", "Docker"]
      }
    },
    {
      date: "01/08/2025 – 15/09/2025",
      company: "Attijari Bank",
      title: "Conception et mise en œuvre d’une solution d’administration et de supervision réseau",
      github: "https://github.com/koussayFaidi2003/ansibleprojectattijari.git",
      pdf: "pdfs/stage3eme.pdf",
      points: [
        "Simulation d’une architecture réseau sécurisée sous GNS3 et VMware, avec configuration du routage dynamique et des tunnels VPN.",
        "Développement d’une interface Python intégrant Ansible pour automatiser la configuration et l’administration des équipements réseau.",
        "Mise en place d’une chaîne décisionnelle complète : collecte et traitement des données (ETL), entrepôt de données (Data Warehouse), tableaux de bord Power BI et portail web de supervision.",
        "Utilisation de Docker et intégration d’outils de diagnostic et de suivi des performances réseau."
      ],
      tags: ["GNS3 & VMware", "Python", "Ansible", "ETL", "Data Warehouse", "Power BI", "Docker"],
      en: {
        title: "Design & Implementation of a Network Administration and Monitoring Solution",
        points: [
          "Simulated a secure network architecture in GNS3 and VMware with dynamic routing and VPN tunnel configuration.",
          "Developed a Python interface integrating Ansible to automate network device configuration and administration.",
          "Implemented a complete BI pipeline: data collection and processing (ETL), Data Warehouse, Power BI dashboards, and a web monitoring portal.",
          "Used Docker and integrated diagnostic and network performance tracking tools."
        ],
        tags: ["GNS3 & VMware", "Python", "Ansible", "ETL", "Data Warehouse", "Power BI", "Docker"]
      }
    },
    {
      date: "07/2023 – 08/2023",
      company: "STEG",
      title: "Stagiaire en laboratoire informatique",
      github: "https://github.com/votre-username/steg-stage-2023",
      points: [
        "Découverte du fonctionnement d’une entreprise publique du secteur énergétique.",
        "Développement des compétences en communication, adaptabilité et travail en milieu professionnel."
      ],
      tags: ["Laboratoire informatique", "Travail en équipe", "Secteur énergétique"],
      en: {
        title: "IT Lab Intern",
        points: [
          "Discovered the operations of a public enterprise in the energy sector.",
          "Strengthened communication, adaptability, and teamwork skills in a professional environment."
        ],
        tags: ["IT Lab", "Teamwork", "Energy Sector"]
      }
    }
  ],

  projects: [
    {
      title: "Dalila — Agent IA de l'Agence Foncière Industrielle (AFI)",
      subtitle: "TOP 6 — Agentic Hackathon ESPRIT",
      year: "2026",
      category: "ai",
      categoryLabel: "Agent IA & OWL",
      github: "https://github.com/koussayFaidi2003/Agentic.git",
      points: [
        "Agent IA multilingue (8 langues dont tunisien/arabizi, français, anglais, arabe, algérien, libyen, allemand, turc) à l'écrit et à la voix (Whisper STT, gTTS, Web Speech API).",
        "Zéro hallucination : données, prix et disponibilités lus directement dans la base AFI via SQLite, ontologie OWL 2 / RDF / SPARQL et recherche sémantique.",
        "Carte interactive Leaflet (50 zones AFI, contours KML des lots, recherche par rayon 10–50 km), API FastAPI intégrée à Laravel et auto-apprentissage contrôlé."
      ],
      tags: ["FastAPI", "Groq / Gemini / Ollama", "OWL 2 / SPARQL", "Whisper & gTTS", "Leaflet & KML", "SQLite", "Laravel API"],
      en: {
        title: "Dalila — AI Agent for the Industrial Land Agency (AFI)",
        subtitle: "TOP 6 — ESPRIT Agentic Hackathon",
        categoryLabel: "AI Agent & OWL",
        points: [
          "Multilingual AI agent (8 languages including Tunisian Arabic/Arabizi, French, English, Standard Arabic, Algerian, Libyan, German, Turkish) supporting text and voice (Whisper STT, gTTS, Web Speech API).",
          "Zero hallucination: all figures, prices, and availability are read directly from the AFI database via SQLite, OWL 2 / RDF / SPARQL ontology, and semantic search.",
          "Interactive Leaflet map (50 AFI zones, KML plot boundaries, 10–50 km radius search), FastAPI service integrated with Laravel, and supervised self-learning."
        ],
        tags: ["FastAPI", "Groq / Gemini / Ollama", "OWL 2 / SPARQL", "Whisper & gTTS", "Leaflet & KML", "SQLite", "Laravel API"]
      }
    },
    {
      title: "Parapharmacy Decision Support System",
      subtitle: "Business Intelligence & Data Science",
      year: "2026",
      category: "bi",
      categoryLabel: "BI & Data",
      github: "https://github.com/koussayFaidi2003/Esprit-PI-4-ERP-BI-5-2026-Verde.git",
      points: [
        "Architecture décisionnelle complète : Staging, ETL avec Talend, Data Warehouse et modélisation en étoile sous SQL Server.",
        "Tableaux de bord Power BI, KPI et mesures DAX pour l’analyse financière, le suivi des paiements et l’évaluation des risques fournisseurs.",
        "Modèles de Machine Learning pour la prédiction de vulnérabilités et la détection d’anomalies avec automatisation MLOps.",
        "Intégration d’une application web, de workflows n8n et d’une supervision Prometheus/Grafana."
      ],
      tags: ["Talend", "SQL Server", "Power BI", "DAX", "MLOps", "n8n", "Prometheus", "Grafana"],
      en: {
        title: "Parapharmacy Decision Support System",
        subtitle: "Business Intelligence & Data Science",
        categoryLabel: "BI & Data",
        points: [
          "End-to-end BI architecture: Staging, ETL with Talend, Data Warehouse, and star schema modeling in SQL Server.",
          "Power BI dashboards, KPIs, and DAX measures for financial analysis, payment tracking, and supplier risk assessment.",
          "Machine Learning models for vulnerability prediction and anomaly detection with MLOps automation.",
          "Integrated web application, n8n workflows, and Prometheus/Grafana monitoring."
        ],
        tags: ["Talend", "SQL Server", "Power BI", "DAX", "MLOps", "n8n", "Prometheus", "Grafana"]
      }
    },
    {
      title: "Harmonic Intelligence System",
      subtitle: "Analyse quantitative et scoring de stratégies",
      year: "2026",
      category: "ai",
      categoryLabel: "IA & Quant",
      github: "https://github.com/koussayFaidi2003/tradingstrategt.git",
      points: [
        "Moteur de scoring multicritère en Python pour évaluer et classer des stratégies de trading selon des indicateurs statistiques, de performance et de risque.",
        "Implémentation de modèles bayésiens, de filtres de risque et d’algorithmes de détection des baisses de marché et d’estimation de récupération."
      ],
      tags: ["Python", "Modèles bayésiens", "Analyse quantitative", "Scoring"],
      en: {
        title: "Harmonic Intelligence System",
        subtitle: "Quantitative Analysis & Strategy Scoring",
        categoryLabel: "AI & Quant",
        points: [
          "Multi-criteria Python scoring engine to evaluate and rank trading strategies using statistical, performance, and risk indicators.",
          "Implemented Bayesian models, risk filters, drawdown detection algorithms, and recovery probability estimation."
        ],
        tags: ["Python", "Bayesian Models", "Quantitative Analysis", "Scoring"]
      }
    },
    {
      title: "Détection d'anomalies routières par Deep Learning",
      subtitle: "Computer Vision",
      year: "2026",
      category: "ai",
      categoryLabel: "IA & Vision",
      github: "https://github.com/koussayFaidi2003/RoadAnomaly.git",
      points: [
        "Détection d'obstacles inhabituels sur la chaussée à partir du dataset RoadAnomaly avec annotations sémantiques au niveau pixel.",
        "Prétraitement des images/masques, jeux train/val/test et modèles Deep Learning pour la segmentation sémantique (CNN, transfert d'apprentissage).",
        "Évaluation via IoU, Dice Score, Precision, Recall et F1-Score avec visualisation des prédictions."
      ],
      tags: ["Python", "TensorFlow/Keras", "OpenCV", "NumPy", "Matplotlib", "CNN"],
      en: {
        title: "Road Anomaly Detection with Deep Learning",
        subtitle: "Computer Vision",
        categoryLabel: "AI & Vision",
        points: [
          "Detected unusual road obstacles from the RoadAnomaly dataset using pixel-level semantic annotations.",
          "Image/mask preprocessing, train/val/test splits, and Deep Learning semantic segmentation models (CNNs, transfer learning).",
          "Evaluated with IoU, Dice Score, Precision, Recall, and F1-Score alongside prediction visualizations."
        ],
        tags: ["Python", "TensorFlow/Keras", "OpenCV", "NumPy", "Matplotlib", "CNN"]
      }
    },
    {
      title: "Prédiction des résultats de matchs NBA",
      subtitle: "Machine Learning",
      year: "2026",
      category: "ai",
      categoryLabel: "Machine Learning",
      
      points: [
        "Modèles de classification Machine Learning pour prédire les résultats de matchs NBA à partir de statistiques historiques équipes/joueurs.",
        "Exploration, prétraitement, sélection de variables et comparaison des modèles via accuracy, précision, rappel et F1-score."
      ],
      tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
      en: {
        title: "NBA Match Outcome Prediction",
        subtitle: "Machine Learning",
        categoryLabel: "Machine Learning",
        points: [
          "Built Machine Learning classification models to predict NBA game outcomes from historical team and player statistics.",
          "Performed data exploration, preprocessing, feature selection, and model comparison using accuracy, precision, recall, and F1-score."
        ],
        tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib"]
      }
    },
    {
      title: "Plateforme de gestion interne TILI",
      subtitle: "Maratech Hackathon — Projet gagnant",
      year: "2025",
      category: "web",
      categoryLabel: "Web & IA",
      github: "https://github.com/koussayFaidi2003/TILI.git",
      points: [
        "Plateforme web intelligente conçue en 42h pour le Tunisia Inclusive Labor Institute : gestion documentaire, projets, tâches, réunions et traçabilité.",
        "Accessibilité avancée : navigation par gestes, assistant vocal multilingue et chatbot basé sur l’IA."
      ],
      tags: ["React", "Node.js", "Express.js", "MongoDB", "API d’IA", "Voix & Gestes"],
      en: {
        title: "TILI Internal Management Platform",
        subtitle: "Maratech Hackathon — Winning Project",
        categoryLabel: "Web & AI",
        points: [
          "Smart web platform built in 42 hours for the Tunisia Inclusive Labor Institute: document management, project/task tracking, meetings, and audit trail.",
          "Advanced accessibility: gesture navigation, multilingual voice assistant, and AI-powered chatbot."
        ],
        tags: ["React", "Node.js", "Express.js", "MongoDB", "AI API", "Voice & Gestures"]
      }
    },
    {
      title: "Projet intégré (PIDEV)",
      subtitle: "Développement Java et Web",
      year: "2025",
      category: "web",
      categoryLabel: "Java & Web",
      github: "https://github.com/ProjectWeb-java/Mentora.git",
      points: [
        "Développement d’une application desktop JavaFX et d’une application web Symfony connectées à une base de données commune et à des API externes."
      ],
      tags: ["Java", "JavaFX", "JDBC", "MySQL", "Symfony", "Doctrine ORM"],
      en: {
        title: "Integrated Project (PIDEV)",
        subtitle: "Java & Web Development",
        categoryLabel: "Java & Web",
        points: [
          "Developed a JavaFX desktop application and a Symfony web application connected to a shared database and external APIs."
        ],
        tags: ["Java", "JavaFX", "JDBC", "MySQL", "Symfony", "Doctrine ORM"]
      }
    },
    {
      title: "Application Mobile de gestion",
      subtitle: "Développement mobile & IA",
      year: "2025",
      category: "web",
      categoryLabel: "Mobile",
      github: "",
      points: [
        "Réalisation d’une application de gestion des utilisateurs, produits et commandes intégrant des API REST, Firebase et des fonctionnalités d’IA."
      ],
      tags: ["FlutterFlow", "Firebase", "REST API", "IA"],
      en: {
        title: "Mobile Management Application",
        subtitle: "Mobile Development & AI",
        categoryLabel: "Mobile",
        points: [
          "Built a mobile app for managing users, products, and orders integrating REST APIs, Firebase, and AI capabilities."
        ],
        tags: ["FlutterFlow", "Firebase", "REST API", "AI"]
      }
    },
    {
      title: "Application Web Full-Stack",
      subtitle: "Développement Web dynamique",
      year: "2024",
      category: "web",
      categoryLabel: "Web",
      github: "",
      points: [
        "Conception d’une application web dynamique avec interface responsive et gestion des données."
      ],
      tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      en: {
        title: "Full-Stack Web Application",
        subtitle: "Dynamic Web Development",
        categoryLabel: "Web",
        points: [
          "Designed and built a dynamic web application with a responsive UI and full database management."
        ],
        tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"]
      }
    },
    {
      title: "Application Desktop – C++ et Qt",
      subtitle: "Gestion de bases de données Oracle",
      year: "2024",
      category: "sys",
      categoryLabel: "Desktop",
      github: "https://github.com/esprit2A4Projet/2a4-smart-physiotherapy-center.git",
      points: [
        "Développement d’une interface graphique C++ / Qt dédiée à la gestion de bases de données Oracle."
      ],
      tags: ["C++", "Qt", "Oracle"],
      en: {
        title: "Desktop Application – C++ & Qt",
        subtitle: "Oracle Database Management",
        categoryLabel: "Desktop",
        points: [
          "Developed a C++ / Qt graphical interface dedicated to managing Oracle databases."
        ],
        tags: ["C++", "Qt", "Oracle"]
      }
    },
    {
      title: "Développement d’un jeu sous Linux",
      subtitle: "Programmation système en C",
      year: "2023",
      category: "sys",
      categoryLabel: "Systèmes & C",
      
      points: [
        "Conception et programmation d’un jeu en langage C dans un environnement Linux virtualisé."
      ],
      tags: ["C", "Ubuntu", "VirtualBox"],
      en: {
        title: "Linux Game Development",
        subtitle: "Systems Programming in C",
        categoryLabel: "Systems & C",
        points: [
          "Designed and programmed a game in C within a virtualized Linux environment."
        ],
        tags: ["C", "Ubuntu", "VirtualBox"]
      }
    }
  ],

  skills: [
    {
      title: "Business Intelligence & Data Engineering",
      items: ["Power BI", "DAX", "ETL", "Data Warehousing", "Modélisation dimensionnelle", "KPI & Reporting"],
      en: {
        title: "Business Intelligence & Data Engineering",
        items: ["Power BI", "DAX", "ETL", "Data Warehousing", "Dimensional Modeling", "KPI & Reporting"]
      }
    },
    {
      title: "Data Science & Machine Learning",
      items: ["Analyse de données", "Apprentissage automatique", "Modélisation prédictive", "Détection d’anomalies"],
      en: {
        title: "Data Science & Machine Learning",
        items: ["Data Analysis", "Machine Learning", "Predictive Modeling", "Anomaly Detection"]
      }
    },
    {
      title: "Bases de données",
      items: ["MySQL", "SQL Server", "Oracle", "MongoDB", "Firebase", "Conception BDD"],
      en: {
        title: "Databases",
        items: ["MySQL", "SQL Server", "Oracle", "MongoDB", "Firebase", "Database Design"]
      }
    },
    {
      title: "ERP & Processus métier",
      items: ["Microsoft Dynamics 365 Sales", "Microsoft Power Apps", "Systèmes ERP", "Gestion des processus métier", "Intégration de données"],
      en: {
        title: "ERP & Business Processes",
        items: ["Microsoft Dynamics 365 Sales", "Microsoft Power Apps", "ERP Systems", "Business Process Management", "Data Integration"]
      }
    },
    {
      title: "Développement Web",
      items: ["HTML5", "CSS3", "JavaScript", "Angular", "React", "Node.js", "Express.js", "PHP", "Symfony", "API REST"],
      en: {
        title: "Web Development",
        items: ["HTML5", "CSS3", "JavaScript", "Angular", "React", "Node.js", "Express.js", "PHP", "Symfony", "REST API"]
      }
    },
    {
      title: "Programmation",
      items: ["Python", "Java", "C / C++", "JavaScript"],
      en: {
        title: "Programming Languages",
        items: ["Python", "Java", "C / C++", "JavaScript"]
      }
    },
    {
      title: "Automatisation & DevOps",
      items: ["Docker", "Ansible", "n8n", "Prometheus", "Grafana", "Git", "GitHub"],
      en: {
        title: "Automation & DevOps",
        items: ["Docker", "Ansible", "n8n", "Prometheus", "Grafana", "Git", "GitHub"]
      }
    },
    {
      title: "Réseaux & Sécurité",
      items: ["Cisco", "OSPF", "EIGRP", "DMVPN / ADVPN", "FortiGate", "SSH", "GNS3"],
      en: {
        title: "Networking & Security",
        items: ["Cisco", "OSPF", "EIGRP", "DMVPN / ADVPN", "FortiGate", "SSH", "GNS3"]
      }
    },
    {
      title: "Développement mobile",
      items: ["FlutterFlow", "Firebase", "REST API"],
      en: {
        title: "Mobile Development",
        items: ["FlutterFlow", "Firebase", "REST API"]
      }
    },
    {
      title: "Systèmes d’exploitation",
      items: ["Linux (Ubuntu)", "Windows"],
      en: {
        title: "Operating Systems",
        items: ["Linux (Ubuntu)", "Windows"]
      }
    }
  ],

  certifications: [
    {
      title: "AWS Academy Graduate - Cloud Foundations",
      issuer: "Amazon Web Services (AWS)",
      date: "10/2026",
      url: "https://www.credly.com/badges/aee23c0c-f301-4172-8ecb-dc284f3a90cb/linked_in_profile"
    },
    {
      title: "Hedera Business Foundation (HBF)",
      issuer: "Hedera",
      date: "10/2026",
      pdf: "pdfs/hbfCertif.pdf"
    },
    {
      title: "Hedera Certified Developer Associate (HCDA)",
      issuer: "Hedera",
      date: "10/2026",
      pdf: "pdfs/HCDACertif.pdf"
    },
    {
      title: "Hedera Certified Foundation (HCF)",
      issuer: "Hedera",
      date: "10/2026",
      pdf: "pdfs/HCFCertif.pdf"
    },
    {
      title: "Legacy Responsive Web Design V8",
      issuer: "freeCodeCamp",
      date: "02/2024",
      url: "https://www.freecodecamp.org/certification/fcccbf5924f-f879-4451-8cf3-f5c57483f83d/responsive-web-design"
    }
  ]
};
