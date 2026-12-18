import type { Lang } from '@/context/LanguageContext';

export const uiText: Record<
  Lang,
  {
    nav: { home: string; experience: string; projects: string; light: string; dark: string };
    home: {
      eyebrow: string;
      role: string;
      viewProjects: string;
      viewExperience: string;
      techStack: string;
      meta: { label: string; value: string; href?: string }[];
      categories: Record<string, string>;
    };
    experience: {
      eyebrow: string;
      title: string;
      present: string;
      rolesLabel: string;
      totalLabel: string;
      subtitleSuffix: string;
      yearSingular: string;
      yearPlural: string;
      monthSingular: string;
      monthPlural: string;
      items: {
        role: string;
        location: string;
        description: string[];
      }[];
    };
    projects: {
      eyebrow: string;
      title: string;
      subtitle: string;
      unavailableNote: string;
      liveDemo: string;
      items: Record<string, string>;
    };
  }
> = {
  en: {
    nav: {
      home: 'Home',
      experience: 'Experience',
      projects: 'Projects',
      light: 'Light',
      dark: 'Dark',
    },
    home: {
      eyebrow: 'Working Student · Karlsruhe, Germany',
      role: 'Full-Stack Engineer · Backend APIs, cloud infrastructure, and AI systems',
      viewProjects: 'View Projects',
      viewExperience: 'View Experience',
      techStack: 'Tech Stack',
      meta: [
        { label: 'Studying', value: 'M.Sc. Computer Science, KIT' },
        { label: 'Availability', value: '20 hrs/week during semester, full-time in breaks' },
        { label: 'Previously', value: 'Software Engineer II at Visteon' },
        {
          label: 'Published',
          value: 'Co-author in Nature Portfolio (2025)',
          href: 'https://doi.org/10.1057/s41599-025-05484-6',
        },
      ],
      categories: {
        Languages: 'Languages',
        Frontend: 'Frontend',
        Backend: 'Backend',
        'Cloud & DevOps': 'Cloud & DevOps',
        'AI / ML': 'AI / ML',
        Databases: 'Databases',
      },
    },
    experience: {
      eyebrow: 'Career',
      title: 'Experience',
      present: 'Present',
      rolesLabel: 'roles',
      totalLabel: 'total',
      subtitleSuffix: 'startups and enterprise',
      yearSingular: 'year',
      yearPlural: 'years',
      monthSingular: 'month',
      monthPlural: 'months',
      items: [
        {
          role: 'Praktikum: Speech Translation',
          location: 'Karlsruhe, Germany',
          description: [
            'Built and evaluated cascaded (**Whisper + NLLB-200**) and end-to-end (**SALMONN-7B with LoRA**) English-to-German speech translation models on **bwUniCluster 3.0** using **PyTorch** and **Hugging Face**.',
          ],
        },
        {
          role: 'Software Engineer (Promoted to Software Engineer II)',
          location: 'Trivandrum, India',
          description: [
            'Built **backend APIs** and the **OEM admin dashboard** for AllGo, letting automakers configure vehicle models, variants, and country-specific app releases for **2.2M+ users**.',
            'Created an **AI chatbot** with **LangChain**, **LangGraph**, and **AWS Bedrock** that turns plain-English questions into **SQL via RAG**, renders tables or charts, and enforces content **guardrails**.',
            'Built an **LLM evaluation framework** with **Langfuse** and **LLM-as-a-Judge** to track quality, **TTFT latency**, and cost, cutting inference spend by **~90%**.',
            'Automated microservice CI/CD across dev, QA, stage, and prod with **Jenkins** and **Docker**, and built an **automated changelog stage (GitLab APIs)** exporting release-audit Excel sheets on merge.',
            'Revamped **Developer Portal v2** to streamline third-party developer onboarding and new OEM partnerships.',
          ],
        },
        {
          role: 'Software Engineer Intern',
          location: 'Trivandrum, India',
          description: [
            'Cut AllGo App Store API latency **under 250 ms** using **caching**, **PostgreSQL indexing**, and **connection pooling**.',
            'Built the **Admin Portal PoC** for AllGo in **React** and **TypeScript** to track third-party app performance across OEMs and vehicle models.',
            'Implemented **OEM configuration** workflows and **reporting views** for platform-wide app metrics.',
          ],
        },
        {
          role: 'Software Engineer Intern',
          location: 'Kochi, India',
          description: [
            'Built **Bootstrap**, a **QR-code asset management** web app deployed to production and actively used by **two restaurants in Singapore**.',
            'Shipped the **full stack in 3 months** with a **React** frontend, **NestJS** APIs, and **AWS** infrastructure (**RDS**, **Lambda**, **EC2**, **API Gateway**).',
          ],
        },
      ],
    },
    projects: {
      eyebrow: 'Selected Work',
      title: 'Projects',
      subtitle: '6 shipped · web, desktop, and AI systems',
      unavailableNote: 'Source not available.',
      liveDemo: 'Live demo',
      items: {
        'WebPage Insights':
          'Built an **AI web assistant** for chatting with webpages via **RAG**, summarizing **YouTube videos**, and querying **CSV files** in plain English, paired with a **Chrome extension**.',
        DeskCal:
          'Created a **live Windows wallpaper calendar** that sits behind desktop icons, supports **click-through mode**, and syncs **multiple Google Calendar & Tasks** accounts offline.',
        'Expense Tracker':
          'Built a **personal finance tracker** to log daily income and expenses, filter by **month or category**, and visualize spending trends on a **serverless AWS** backend.',
        MSMErise:
          'Co-built an **MSME portal** for **crowdfunding**, **investment tracking**, and an **industrial equipment marketplace**. Won **2nd place** at the Summer Startup Festival Archathon.',
        GymStreak:
          'Built a **workout tracker** for logging sets and weights with a **90s rest timer**, browsing **routine templates**, and keeping **training streaks** alive.',
        Portfolio:
          'Designed and built my **personal portfolio** as a fast, **type-safe React SPA** with a **dark blue-accented UI** and **Firebase Hosting** deployment.',
      },
    },
  },
  de: {
    nav: {
      home: 'Start',
      experience: 'Erfahrung',
      projects: 'Projekte',
      light: 'Hell',
      dark: 'Dunkel',
    },
    home: {
      eyebrow: 'Werkstudent · Karlsruhe, Deutschland',
      role: 'Full-Stack-Entwickler · Backend-APIs, Cloud-Infrastruktur und KI-Systeme',
      viewProjects: 'Projekte ansehen',
      viewExperience: 'Berufserfahrung',
      techStack: 'Tech Stack',
      meta: [
        { label: 'Studium', value: 'M.Sc. Informatik, KIT' },
        { label: 'Verfügbarkeit', value: '20 Std./Woche im Semester, Vollzeit in den Ferien' },
        { label: 'Zuvor', value: 'Software Engineer II bei Visteon' },
        {
          label: 'Publikation',
          value: 'Ko-Autor in Nature Portfolio (2025)',
          href: 'https://doi.org/10.1057/s41599-025-05484-6',
        },
      ],
      categories: {
        Languages: 'Sprachen',
        Frontend: 'Frontend',
        Backend: 'Backend',
        'Cloud & DevOps': 'Cloud & DevOps',
        'AI / ML': 'KI / ML',
        Databases: 'Datenbanken',
      },
    },
    experience: {
      eyebrow: 'Werdegang',
      title: 'Berufserfahrung',
      present: 'Heute',
      rolesLabel: 'Stationen',
      totalLabel: 'gesamt',
      subtitleSuffix: 'Startups und Konzern',
      yearSingular: 'Jahr',
      yearPlural: 'Jahre',
      monthSingular: 'Monat',
      monthPlural: 'Monate',
      items: [
        {
          role: 'Praktikum: Sprachübersetzung',
          location: 'Karlsruhe, Deutschland',
          description: [
            'Entwicklung und Evaluation kaskadierter (**Whisper + NLLB-200**) sowie End-to-End-Modelle (**SALMONN-7B mit LoRA**) für Englisch-Deutsch-Sprachübersetzung auf **bwUniCluster 3.0** mit **PyTorch** und **Hugging Face**.',
          ],
        },
        {
          role: 'Software Engineer (Befördert zum Software Engineer II)',
          location: 'Trivandrum, Indien',
          description: [
            'Entwicklung von **Backend-APIs** und dem **OEM-Admin-Dashboard** für AllGo zur Konfiguration von Fahrzeugmodellen, Varianten und länderspezifischen App-Releases für **2,2 Mio.+ Nutzer**.',
            'Entwicklung eines **KI-Chatbots** mit **LangChain**, **LangGraph** und **AWS Bedrock**, der natürliche Sprache per **RAG in SQL** übersetzt, Tabellen oder Diagramme rendert und **Guardrails** durchsetzt.',
            'Aufbau eines **LLM-Evaluations-Frameworks** mit **Langfuse** und **LLM-as-a-Judge** für Qualität, **TTFT-Latenz** und Kosten mit **~90 % geringeren Inferenzkosten**.',
            'Automatisierung von Microservice-CI/CD-Pipelines über dev, QA, stage und prod mit **Jenkins** und **Docker** sowie einer **automatischen Changelog-Stage (GitLab-APIs)** für Release-Audit-Exports.',
            'Neugestaltung des **Developer Portal v2** zur Beschleunigung des Onboardings von Drittanbietern und neuen OEM-Partnerschaften.',
          ],
        },
        {
          role: 'Praktikant Softwareentwicklung',
          location: 'Trivandrum, Indien',
          description: [
            'Senkung der AllGo-App-Store-API-Latenz auf **unter 250 ms** durch **Caching**, **PostgreSQL-Indexierung** und **Connection Pooling**.',
            'Entwicklung des **Admin-Portal-PoC** für AllGo in **React** und **TypeScript** zur Überwachung von Drittanbieter-Apps über OEMs und Fahrzeugmodelle hinweg.',
            'Umsetzung von **OEM-Konfigurationsabläufen** und **Reporting-Ansichten** für plattformweite App-Kennzahlen.',
          ],
        },
        {
          role: 'Praktikant Softwareentwicklung',
          location: 'Kochi, Indien',
          description: [
            'Entwicklung von **Bootstrap**, einer produktiven **QR-Code-Asset-Management**-Web-App im aktiven Einsatz in **zwei Restaurants in Singapur**.',
            'Auslieferung des **kompletten Stacks in 3 Monaten** mit **React**-Frontend, **NestJS**-APIs und **AWS**-Infrastruktur (**RDS**, **Lambda**, **EC2**, **API Gateway**).',
          ],
        },
      ],
    },
    projects: {
      eyebrow: 'Ausgewählte Arbeiten',
      title: 'Projekte',
      subtitle: '6 Projekte · Web, Desktop und KI-Systeme',
      unavailableNote: 'Quellcode nicht verfügbar.',
      liveDemo: 'Live-Demo',
      items: {
        'WebPage Insights':
          '**KI-Web-Assistent** für Webseiten-Q&A per **RAG**, **YouTube-Zusammenfassungen** und **CSV-Analysen** in natürlicher Sprache, ergänzt durch eine **Chrome-Erweiterung**.',
        DeskCal:
          '**Interaktiver Windows-Desktop-Kalender**, der hinter Desktop-Symbolen liegt, **Click-Through-Modus** unterstützt und **mehrere Google-Kalender- & Tasks-Konten** offline synchronisiert.',
        'Expense Tracker':
          '**Persönlicher Finanz-Tracker** für tägliche Einnahmen und Ausgaben mit Filterung nach **Monat oder Kategorie** und Auswertungen auf einem **Serverless-AWS**-Backend.',
        MSMErise:
          'Mitentwickeltes **KMU-Portal** für **Crowdfunding**, **Investment-Tracking** und einen **Marktplatz für Industrieanlagen**. **2. Platz** beim Summer Startup Festival Archathon.',
        GymStreak:
          '**Workout-Tracker** zum Loggen von Sätzen und Gewichten mit **90-Sekunden-Pausentimer**, **Trainingsplan-Vorlagen** und **Streak-Tracking**.',
        Portfolio:
          'Persönliches **Portfolio** als schnelle, **typsichere React-SPA** mit **Hell-/Dunkel-Modus**, blauem Akzent-Theme und Hosting auf **Firebase Hosting**.',
      },
    },
  },
};
