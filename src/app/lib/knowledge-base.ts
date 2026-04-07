import { KnowledgeChunk } from "../model/types/rag.types";

export const knowledgeBase: KnowledgeChunk[] = [
  // Identity
  {
    id: "identity-1",
    category: "identity",
    content: `Ich bin Software & Data Architect und entwickle skalierbare Softwarelösungen an der Schnittstelle zwischen klassischem Engineering und moderner Intelligenz. Mein Fokus liegt auf der Transformation komplexer Daten durch moderne KI-Modelle in echten Mehrwert – von Full-Stack-Architekturen bis hin zum Deployment von RAG-Systemen.`,
    keywords: [
      "who",
      "name",
      "identity",
      "developer",
      "engineer",
      "architect",
      "data",
      "software",
      "background",
      "über mich",
    ],
  },
  {
    id: "identity-2",
    category: "identity",
    content: `Ich bin in Gießen (Hessen), Deutschland, ansässig und weltweit für Remote-Arbeit verfügbar. Aktuell bin ich offen für neue Freelance-Projekte, Consulting-Aufträge sowie Senior AI/ML-Positionen. Ich reagiere in der Regel innerhalb von 24 Stunden auf Anfragen.`,
    keywords: [
      "location",
      "gießen",
      "deutschland",
      "available",
      "remote",
      "freelance",
      "hire",
      "contact",
      "verfügbar",
      "kontakt",
    ],
  },

  // Skills
  {
    id: "skills-1",
    category: "skills",
    content: `Core Software & Data Architecture:
- Backend: Java 21, Spring Boot (Security, Hibernate), Python (FastAPI, Flask), Node.js
- Frontend: Next.js, React, TypeScript, Angular, Tailwind CSS
- Data Analysis: Pandas, Scikit-Learn, Matplotlib, Seaborn, EDA & ML Pipelines
- Infrastructure: Docker, Kubernetes, AWS, Maven, API Orchestration (Microservices)
- Databases: PostgreSQL (Expert), Redis, Hibernate ORM`,
    keywords: [
      "software",
      "architecture",
      "java",
      "spring boot",
      "python",
      "backend",
      "fullstack",
      "typescript",
      "docker",
      "database",
    ],
  },
  {
    id: "skills-2",
    category: "skills",
    content: `AI & Machine Learning Engineering:
- Deep Learning: PyTorch, TensorFlow, CNNs (Kidney Disease Classification)
- MLOps: DVC (Data Versioning), Modular Config Management (YAML), ML pipelines
- NLP & LLMs: OpenAI API, Claude API, Fine-tuning Stable Diffusion (LoRA/QLoRA)
- Computer Vision: CNN architectures for medical imaging and Generative Art (SDXL)
- Automation: AI-driven business process automation and SaaS integration`,
    keywords: [
      "ai",
      "ml",
      "pytorch",
      "tensorflow",
      "cnn",
      "mlops",
      "dvc",
      "nlp",
      "vision",
      "automation",
      "stable diffusion",
    ],
  },
  {
    id: "skills-3",
    category: "skills",
    content: `Specialized AI & Agentic Systems:
- RAG Systems: Building Retrieval-Augmented Generation with LangChain & LangGraph
- AI Agents: Autonomous agents with persistent memory, tool-use, and multi-agent collaboration
- Vector Search: Vector store integration for SaaS knowledge bases (SupportAI)
- Generative AI: Custom LoRA adapters, ControlNet, and GPU auto-scaling (Modal)
- Real-time AI: WebSockets for high-concurrency AI Chatbots and 24/7 support systems`,
    keywords: [
      "rag",
      "langchain",
      "langgraph",
      "agents",
      "vector",
      "generative ai",
      "lora",
      "saas",
      "websockets",
    ],
  },

  // Projects
  {
    id: "project-support-ai",
    category: "projects",
    content: `Project: SupportAI - SaaS Platform
Une plateforme SaaS de Chatbot IA permettant aux entreprises de télécharger leur base de connaissances et d'intégrer un widget de support via un simple tag script. Conçu pour une haute disponibilité (24/7) avec gestion des vecteurs pour des réponses précises.
Tech stack: Next.js, TypeScript, Tailwind, OpenAI API, Vector Databases.
Status: Live Demo disponible.`,
    keywords: [
      "saas",
      "chatbot",
      "support",
      "ai",
      "knowledge base",
      "nextjs",
      "typescript",
      "openai",
    ],
  },
  {
    id: "project-kidney-classification",
    category: "projects",
    content: `Project: Kidney Disease Classification
Système de Deep Learning utilisant des CNN pour classifier les maladies rénales à partir d'images CT. Inclut un pipeline MLOps complet avec DVC pour le versioning des données et une gestion de configuration modulaire (YAML).
Tech stack: Python, TensorFlow, DVC, CNN, MLOps, Flask.
Github: prkd2002 (Kidney-Disease-Classification-MLOps)`,
    keywords: [
      "medical",
      "vision",
      "cnn",
      "tensorflow",
      "mlops",
      "dvc",
      "healthcare",
      "classification",
    ],
  },
  {
    id: "project-enterprise-api",
    category: "projects",
    content: `Project: Enterprise-Grade Task Management
Une application FastAPI prête pour la production démontrant des pratiques d'ingénierie logicielle de niveau Senior : architecture propre, tests complets et déploiement professionnel.
Tech stack: FastAPI, PostgreSQL, Python, Docker, Docker Compose.
Github: Rustyfull (Enterprise-Grade-Task-and-Resource-Management-System)`,
    keywords: [
      "backend",
      "fastapi",
      "enterprise",
      "clean architecture",
      "docker",
      "postgresql",
      "python",
    ],
  },
  {
    id: "project-agents",
    category: "projects",
    content: `Project: AI Agent Framework
Framework open-source pour agents autonomes avec mémoire persistante et utilisation d'outils (browsing, exécution de code, appels API). Supporte la collaboration multi-agents.
Tech stack: LangGraph, Claude API, Redis, WebSockets, Next.js.
Status: Framework open-source.`,
    keywords: [
      "agent",
      "autonomous",
      "langgraph",
      "automation",
      "multi-agent",
      "websockets",
      "redis",
    ],
  },
  {
    id: "project-genart",
    category: "projects",
    content: `Project: Generative Art Platform
Fine-tuning de Stable Diffusion XL avec adaptateurs LoRA personnalisés. Permet l'entraînement sur un style propre en 20 min. Utilise ControlNet pour le guidage de structure et un backend GPU auto-scaling.
Tech stack: Diffusers, LoRA, QLoRA, Gradio, Modal, GPU Cloud.`,
    keywords: [
      "generative",
      "art",
      "stable diffusion",
      "lora",
      "diffusion",
      "sdxl",
      "qlora",
      "modal",
    ],
  },
  {
    id: "project-analytics",
    category: "projects",
    content: `Project: Student Performance Analytics
Pipeline ML de bout en bout analysant l'impact des facteurs socio-économiques sur les scores aux tests. Inclut une EDA rigoureuse, du prétraitement de données et un entraînement multi-modèles (régression).
Tech stack: Python, Scikit-Learn, Seaborn, Pandas, Matplotlib.`,
    keywords: [
      "data analysis",
      "analytics",
      "ml pipeline",
      "eda",
      "regression",
      "scikit-learn",
      "pandas",
    ],
  },

  // CERTIFICATIONS
  {
    id: "cert-1",
    category: "certifications",
    content: `Verified Credentials & Learning Paths:
1. Spring Boot Grundkurs — LinkedIn Learning (Mar 2025) ✓
2. React Grundkurs — LinkedIn Learning (Aug 2025) ✓
3. Docker lernen — LinkedIn Learning (Aug 2025) ✓
4. Machine Learning Grundlagen — LinkedIn Learning (Nov 2024) ✓
5. Angular-Entwickler:in (Learning Path) — LinkedIn Learning (Jan 2024) ✓
6. Node.js & TypeScript Grundkurs — LinkedIn Learning (Jan 2024) ✓
7. Bootstrap 5 Grundkurs — LinkedIn Learning (Dec 2023) ✓
8. Learning Git and GitHub — LinkedIn Learning (Aug 2023) ✓`,
    keywords: [
      "certification",
      "certificate",
      "credential",
      "linkedin learning",
      "spring boot",
      "react",
      "docker",
      "machine learning",
      "angular",
      "node.js",
      "typescript",
      "git",
    ],
  },
  // EXPERIENCE
  {
    id: "exp-1",
    category: "experience",
    content: `Berufserfahrung & Key Projects:
- Software & Data Architect @ ROTHENBERGER (2025–2026): Alleinverantwortliche Konzeption & 
  Entwicklung einer Enterprise-Web-App (Spring Boot/Angular). Implementierung von CI/CD, 
  SonarQube-Qualitätsstandards und Cloud-Hosting.
- Lead AI Developer @ SupportAI SaaS (2024–2025): Architektur eines RAG-basierten 
  Chatbot-Systems für Unternehmen. Integration von Vector-Datenbanken und OpenAI-APIs 
  für 24/7 automatisierten Support.
- ML & MLOps Engineer @ Independent Projects (2023–2024): Entwicklung von Deep Learning 
  Pipelines (CNNs) für medizinische Bildklassifizierung. Deployment mit DVC und 
  Docker zur Sicherstellung von Reproduzierbarkeit und Skalierbarkeit.`,
    keywords: [
      "erfahrung",
      "beruf",
      "karriere",
      "rothenberger",
      "software architect",
      "ai engineer",
      "fullstack",
      "work",
    ],
  },

  // CONTACT
  {
    id: "contact-1",
    category: "contact",
    content: `Kontaktinformationen & Verfügbarkeit:
- Name: Peguy Rusty Kana Donwoung
- Standort: Gießen, Hessen (Bereit für Remote-Arbeit weltweit)
- Email: myrusty@gmail.com
- LinkedIn: linkedin.com/in/rustyaidev
- GitHub: github.com/prkd2002 (Main) | github.com/Rustyfull (Dev)
- Status: Informatik-Student im 6. Semester (Bachelorarbeit lfd., Note 1.5)
- Verfügbarkeit: Ab sofort für Freelance-Projekte oder Consulting im Bereich 
  Banking-Lösungen, Full-Stack & KI. Antwort innerhalb von 24h.`,
    keywords: [
      "kontakt",
      "email",
      "linkedin",
      "github",
      "mieten",
      "nachricht",
      "gießen",
      "hessen",
      "student",
      "informatik",
      "bachelor",
      "thm",
    ],
  },
  {
    id: "contact-2",
    category: "contact",
    content: `Zusammenarbeit & Fokus:
Ich interessiere mich besonders für Projekte an der Schnittstelle von FinTech, 
Microservices-Architekturen und Event-Driven Design (Kafka/WebSockets). 
Egal ob es um die Skalierung von Spring Boot Backends oder die Integration 
moderner KI-Agenten geht – lassen Sie uns gemeinsam innovative Lösungen bauen.`,
    keywords: [
      "fintech",
      "banking",
      "zusammenarbeit",
      "projekt",
      "microservices",
      "kafka",
      "beratung",
    ],
  },

  // PHILOSOPHY
  {
    id: "philosophy-1",
    category: "philosophy",
    content: `Mein Ansatz für Software & KI-Entwicklung: Ich bin überzeugt, dass exzellente 
Produkte sowohl tiefe technische Präzision als auch echtes Product-Thinking erfordern. 
Ich starte immer beim Problem, nicht bei der Technologie. Meine Prinzipien: 
(1) Enterprise-Stabilität (Spring Boot/Clean Code) trifft auf KI-Innovation, 
(2) Datenintegrität und Nachvollziehbarkeit vor bloßer Modellkomplexität, 
(3) Agilität durch CI/CD und iteratives Deployment (Scrum-Mindset), 
(4) Enge Verzahnung von Business-Logik (FinTech/Banking) und intelligenten Systemen.`,
    keywords: [
      "ansatz",
      "philosophie",
      "methodik",
      "werte",
      "prinzipien",
      "denkweise",
      "software-architektur",
      "clean code",
    ],
  },
];
