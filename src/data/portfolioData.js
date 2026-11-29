export const PORTFOLIO_DATA = {
  personal: {
    name: 'Brian Mulindi',
    handle: 'Mulindi Jr.',
    title: 'Full-Stack Software Engineer · Laravel, React & Node.js',
    roles: [
      'Full-Stack Software Engineer',
      'Laravel & React Developer',
      'API & Systems Architect',
      'Enterprise ERP & LIMS Dev',
    ],
    tagline:
      'Designing and developing scalable web applications, enterprise systems, and RESTful APIs across Laravel, React, Next.js, TypeScript, Node.js, and modern relational and NoSQL databases.',
    status: 'Available to take on new projects',
    statusType: 'available',
    availabilityShort: 'Available for projects',
    consoleLabel: 'Mulindi Jr.',
    location: '2nd Sunrise Ave, Ruiru, Kenya',
    shortLocation: 'Ruiru, Kenya (UTC+3)',
    timezone: 'UTC+3 (EAT)',
    timeZoneId: 'Africa/Nairobi',
    email: 'mulindijrn@gmail.com',
    phone: '+254 713 621 330',
    phoneHref: 'tel:+254713621330',
    avatar: '/images/portrait.jpg',
    aboutAvatar: '/images/about-portrait.jpg',
    bio: "I'm a full-stack software engineer building scalable web applications, enterprise systems, and RESTful APIs across Laravel, React, Next.js, TypeScript, Node.js, Express, MySQL, and MongoDB. From multi-tenant LIMS, retail ERP/POS, and hotel PMS platforms to responsive client interfaces, I focus on clean architecture, reliability, and seamless user experiences.",
    philosophy:
      'Results-driven Full-Stack Software Engineer with hands-on experience designing and developing scalable web applications using Laravel, React, Next.js, Node.js, Express.js, JavaScript, TypeScript, and modern frontend technologies. Experienced in building enterprise-grade RESTful APIs, authentication systems, administrative dashboards, LIMS, hotel management systems, and e-commerce platforms.',
    contactIntro:
      "I'm currently available to take on new projects. Feel free to send a message about anything that you want me to work on.",
    web3FormsAccessKey: '5165c909-4623-47d9-b845-289d701649df',
    socials: {
      github: 'https://github.com/mulindijr',
      linkedin: 'https://linkedin.com/in/mulindijr',
      twitter: 'https://twitter.com/mulindijr',
      facebook: 'https://facebook.com/mulindijrn',
      whatsapp: 'https://wa.me/254713382707',
      email: 'mailto:mulindijrn@gmail.com',
    },
  },

  resume: {
    pdfUrl: '/Brian-Mulindi-CV.pdf',
    filename: 'Brian-Mulindi-CV.pdf',
    subtitle: 'Full-Stack Software Engineer · Downloadable CV & print view',
  },

  navigation: [
    {
      id: 'overview',
      label: 'Dashboard',
      path: '/',
      icon: 'LayoutDashboard',
    },
    { id: 'about', label: 'About Me', path: '/about', icon: 'User' },
    { id: 'skills', label: 'Skills & Stack', path: '/skills', icon: 'Cpu' },
    {
      id: 'projects',
      label: 'Projects',
      path: '/projects',
      icon: 'FolderKanban',
    },
    {
      id: 'experience',
      label: 'Experience',
      path: '/experience',
      icon: 'Briefcase',
    },
    {
      id: 'education',
      label: 'Education',
      path: '/education',
      icon: 'GraduationCap',
    },
    { id: 'services', label: 'Services', path: '/services', icon: 'Layers' },
    { id: 'contact', label: 'Contact', path: '/contact', icon: 'Mail' },
    {
      id: 'resume',
      label: 'Resume / CV',
      path: '/resume',
      icon: 'FileText',
      badge: 'PDF',
    },
  ],

  stats: [
    {
      label: 'Portfolio Projects',
      value: '18',
      change: 'LIMS, ERP/POS, PMS & Web',
      icon: 'Rocket',
    },
    {
      label: 'Services Offered',
      value: '10',
      change: 'Engineering, APIs, AI & growth',
      icon: 'Layers',
    },
    {
      label: 'Core Technologies',
      value: '14+',
      change: 'Laravel, React, Node, Python & SQL',
      icon: 'Cpu',
    },
    {
      label: 'Education',
      value: 'BSc IT',
      change: 'MKU · Moringa School',
      icon: 'GraduationCap',
    },
  ],

  quickTools: [
    { name: 'JavaScript (ES6+)', category: 'Frontend', level: 90 },
    { name: 'Tailwind CSS', category: 'Frontend', level: 90 },
    { name: 'React & Redux', category: 'Frontend', level: 85 },
    { name: 'Node.js & Express', category: 'Backend', level: 80 },
    { name: 'Python', category: 'Backend', level: 80 },
    { name: 'Next.js', category: 'Frontend', level: 75 },
    { name: 'MongoDB', category: 'Database', level: 75 },
  ],

  skillCategories: [
    'All',
    'Frontend',
    'Backend & APIs',
    'Databases',
    'Tools & Languages',
  ],

  skills: [
    {
      name: 'JavaScript (ES6+)',
      category: 'Frontend',
      level: 90,
      note: 'Core language across React, Node.js, and modern web apps',
    },
    {
      name: 'Tailwind CSS',
      category: 'Frontend',
      level: 90,
      note: 'Responsive layouts and utility-first UI styling',
    },
    {
      name: 'React & Redux',
      category: 'Frontend',
      level: 85,
      note: 'React Hooks, component systems, Axios, and state management',
    },
    {
      name: 'Node.js & Express',
      category: 'Backend & APIs',
      level: 80,
      note: 'RESTful APIs, authentication, and server-side business logic',
    },
    {
      name: 'Python',
      category: 'Backend & APIs',
      level: 80,
      note: 'Backend services with Flask and CLI tooling',
    },
    {
      name: 'Next.js',
      category: 'Frontend',
      level: 75,
      note: 'Production React framework and modern routing',
    },
    {
      name: 'MongoDB',
      category: 'Databases',
      level: 75,
      note: 'NoSQL schemas and Mongoose data modeling',
    },
    {
      name: 'TypeScript',
      category: 'Tools & Languages',
      note: 'Typed JavaScript for scalable frontend and backend apps',
    },
    {
      name: 'PHP & Laravel',
      category: 'Backend & APIs',
      note: 'MVC, service layer, RBAC, versioned REST APIs, and Livewire',
    },
    {
      name: 'Flask',
      category: 'Backend & APIs',
      note: 'Python REST APIs with SQLAlchemy models and migrations',
    },
    {
      name: 'MySQL & SQLAlchemy',
      category: 'Databases',
      note: 'Relational schema design, CRUD operations, and migrations',
    },
    {
      name: 'Vite & Vanilla CSS',
      category: 'Frontend',
      note: 'Fast modern builds and custom responsive stylesheets',
    },
    {
      name: 'Git, GitHub & Linux',
      category: 'Tools & Languages',
      note: 'Collaborative workflows, Postman, Composer, npm, VS Code, Figma',
    },
    {
      name: 'Integrations',
      category: 'Backend & APIs',
      note: 'Stripe, M-Pesa workflows, Cloudinary, and Nodemailer emails',
    },
  ],

  setup: {
    ide: 'Visual Studio Code',
    os: 'Linux / Windows (WSL2)',
    stack: 'Laravel, React, Next.js, Node.js, Express, MySQL, MongoDB',
    workflow: 'Git, GitHub, Composer, npm, Postman, Figma',
    integrations: 'Stripe, M-Pesa, Cloudinary, Nodemailer, Web3Forms',
  },

  achievements: [
    'Designed scalable RESTful API architectures using Laravel, Node.js, and Express.js.',
    'Built multiple full-stack applications from concept to deployment.',
    'Implemented authentication, authorization, activity logging, and role-based access control (RBAC).',
    'Applied clean architecture principles and service-layer patterns to improve maintainability.',
    'Integrated third-party services including email notifications, Stripe, Cloudinary, and M-Pesa payment workflows.',
    'Developed responsive user interfaces using React and Tailwind CSS.',
    'Worked extensively with Git and collaborative development workflows.',
  ],

  highlights: [
    {
      year: '2021 — 2025',
      title: 'BSc in Information Technology — Mount Kenya University',
      description:
        'Earned a Bachelor of Science in Information Technology while building full-stack web applications.',
    },
    {
      year: '2023 — 2024',
      title: 'Software Engineering — Moringa School',
      description:
        'Completed Certificate in Software Engineering focused on React, Python, Flask, SQL, and collaborative software delivery.',
    },
    {
      year: 'Production & Enterprise',
      title: 'Client Websites & Imara LIMS',
      description:
        'Contributed to Imara LIMS and shipped production platforms including Etiba Training College, UrbanScape Engineering Solutions, and Wakili Advocates.',
    },
    {
      year: 'Ongoing',
      title: 'Continuous Learning',
      description:
        'Online courses, tutorials, and hands-on engineering to keep expanding across modern frontend and backend stacks.',
    },
  ],

  recentActivity: [
    {
      id: 1,
      title: 'ImaraERP & POS (with Headless Shop API)',
      timestamp: 'Laravel · MySQL · Daraja M-Pesa · Passport/Sanctum',
      details:
        'Multi-branch retail & wholesale ERP with FIFO inventory, accounting ledgers, M-Pesa STK Push checkout, and a headless Shop API.',
      badge: 'ERP & POS',
    },
    {
      id: 2,
      title: 'Hotelia PMS (Admin Panel & Laravel 13 API)',
      timestamp: 'Laravel 13 · React 19 · TanStack Query · Stancl Tenancy',
      details:
        'Multi-tenant property management system with tape chart availability, pessimistic booking locks, RBAC, and 231 PHPUnit tests.',
      badge: 'PMS',
    },
    {
      id: 3,
      title: 'CSI AQM & ESH LIMS',
      timestamp: 'Laravel 12 · Livewire 4 · MySQL · TCPDF / DomPDF',
      details:
        'Air Quality Monitoring (AQM) field sampling workflow, source points, readiness validation, and ESH CAPA & training reports.',
      badge: 'LIMS',
    },
    {
      id: 4,
      title: 'KEWI Water LIMS',
      timestamp: 'Laravel 12 · Livewire · Sanctum · DomPDF',
      details:
        'Public tokenized sample submission portal, water monitoring ingest API docs, segregation-of-duties invoice approval, and PDF receipts.',
      badge: 'LIMS',
    },
  ],

  projectFilters: [
    'All',
    'LIMS',
    'ERP & POS',
    'Full-Stack',
    'Frontend',
    'Backend',
  ],

  projects: [
    {
      id: 'imara-erp-pos',
      title: 'ImaraERP & POS',
      category: 'ERP & POS',
      tags: ['Full-Stack'],
      status: 'Deployed',
      shortDescription:
        'Multi-branch retail & wholesale ERP, POS, FIFO inventory, accounting ledgers, M-Pesa STK Push, and headless Shop API.',
      description:
        'Enterprise Retail & Wholesale ERP, Point of Sale (POS), and headless e-commerce backend (ImaraPOS / Vawa Scents deployment) built with Laravel — combining multi-location FIFO inventory costing, supplier purchases, Chart of Accounts & financial reporting, cash register denomination reconciliation, manager discount approvals, Safaricom M-Pesa Daraja STK Push, and a full Shop API.',
      architecture: [
        'Laravel multi-branch ERP & FIFO inventory engine with lot/batch COGS tracking',
        'Accounting module with Chart of Accounts, bank transfers, expenses & financial reports',
        'Headless Shop REST API with retail/wholesale pricing tiers, smart cart & Postman spec',
        'Safaricom Daraja M-Pesa STK Push integration, callback handler & feature test suite',
      ],
      features: [
        'Multi-branch POS counter with cash register denominations, discrepancy tracking & 80mm thermal receipts',
        'Purchases, requisitions, supplier ledgers, customer credit accounts & real-time discount approvals',
        'Fragrance retail automation: oil-to-bottle auto-matching, 4ml fixed pricing & dynamic scents CRUD',
        'Headless Shop API powering online catalog, wholesale tiers, top-selling products & M-Pesa checkout',
      ],
      tech: ['Laravel', 'MySQL', 'M-Pesa Daraja', 'REST API', 'Passport'],
      image: '/images/projects/imara-erp-pos.svg',
      demoUrl: null,
      githubUrl: null,
      featured: false,
    },
    {
      id: 'imara-lims',
      title: 'Imara LIMS',
      category: 'LIMS',
      tags: ['Full-Stack'],
      status: 'Deployed',
      shortDescription:
        'Enterprise Laboratory Information Management System for analytical workflows, RFT intake, and CoA generation.',
      description:
        'Enterprise LIMS platform built for analytical and chemical laboratories to automate sample reception, chain of custody logging, analytical parameters, multi-tier approvals, Excel reporting, and Certificate of Analysis (CoA) generation.',
      architecture: [
        'Laravel 12 MVC + Livewire reactive lab entity management',
        'MySQL relational schemas with full audit logging',
        'DomPDF, PHPJasper, and Maatwebsite Excel export pipelines',
        'CRM feedback, complaints, and tablet RFT intake workflows',
      ],
      features: [
        'Interactive lab dashboard with KPIs and analytical method charts',
        'Livewire lab entity CRUD with Excel export workflows',
        'Tablet-friendly Request for Testing (RFT) and PDF storage',
        'CRM customer feedback tracking and client portal bookings',
      ],
      tech: ['Laravel', 'Livewire', 'MySQL', 'Bootstrap', 'PHP'],
      image: '/images/projects/imara-lims.svg',
      demoUrl: 'https://imaralims.com',
      githubUrl: null,
      featured: true,
    },
    {
      id: 'kewi-lims',
      title: 'KEWI Water LIMS',
      category: 'LIMS',
      tags: ['Full-Stack'],
      status: 'Deployed',
      shortDescription:
        'Water monitoring and lab billing LIMS with tokenized client sample portal and approval segregation of duties.',
      description:
        'Laboratory Information Management System tailored for Kenya Water Institute (KEWI), combining a public tokenized sample submission portal, water-monitoring device ingest integration, dynamic invoicing, and strict payment approval governance.',
      architecture: [
        'Laravel 12 + Livewire + MySQL with Sanctum and Swagger API docs',
        'Dedicated SampleSubmissionService with automated feature tests',
        'Segregation-of-duties billing approval workflow with designated approvers',
        'DomPDF official payment receipt and quotation generation',
      ],
      features: [
        'Public tokenized Customer Portal for water sample submissions',
        'Water monitoring received parameters and device-ingest API docs',
        'Editable invoice line items with dynamic parameters and tax calculation',
        'Official payment receipt modal/PDF and dynamic inventory trend charts',
      ],
      tech: ['Laravel 12', 'Livewire', 'MySQL', 'Sanctum', 'DomPDF'],
      image: '/images/projects/kewi-lims.svg',
      demoUrl: null,
      githubUrl: null,
      featured: false,
    },
    {
      id: 'csi-aqm-esh-lims',
      title: 'CSI AQM & ESH LIMS',
      category: 'LIMS',
      tags: ['Full-Stack'],
      status: 'Deployed',
      shortDescription:
        'Air Quality Monitoring (AQM) field sampling workflow and Environmental Safety & Health (ESH) management suite.',
      description:
        'Specialized Air Quality Monitoring (AQM) and Environmental Safety & Health (ESH) platform extending LIMS operations to field sampling readiness, source points & sampling trains, digitized sampling PDFs, CAPA boards, and safety training tracking.',
      architecture: [
        'Laravel 12 + Livewire 4 + MySQL with standardized PDF templates (TCPDF/FPDI/DomPDF)',
        'Domain models and migrations for AQM source points and sampling trains',
        'Sampling form readiness validation service backed by unit & integration tests',
        'ESH module with CAPA board, training catalog pagination, and branded exports',
      ],
      features: [
        'AQM job management and field sampling workflow UI',
        'Digitized sampling forms with dynamic schemas and readiness checks',
        'Standardized AQM & ESH PDF report generation',
        'CAPA management board and safety training & certification records',
      ],
      tech: ['Laravel 12', 'Livewire 4', 'MySQL', 'TCPDF', 'DomPDF'],
      image: '/images/projects/csi-aqm-lims.svg',
      demoUrl: null,
      githubUrl: null,
      featured: false,
    },
    {
      id: 'polucon-multi-lab-lims',
      title: 'Polucon, KEBS & Fivet LIMS',
      category: 'LIMS',
      tags: ['Full-Stack'],
      status: 'Deployed',
      shortDescription:
        'Custom analytical lab modules across Polucon, KEBS, Fivet, and Pwani Oil LIMS deployments.',
      description:
        'Tailored laboratory workflows and governance modules engineered across multiple enterprise LIMS client deployments, covering physical sample storage slots, microbiology isolation worksheets, equipment calibration, and Livewire audit logs.',
      architecture: [
        'Multi-branch client configurations built on Laravel + Livewire + MySQL',
        'Sticky sample code sequencing and main/slot storage allocation models',
        'Livewire migrations for audit logs, certifications, and customer portals',
        'Google Maps Kenya facility selector integrated into CRM modals',
      ],
      features: [
        'KEBS lab storage management with main storage units and slot tracking',
        'Fivet Aspergillus isolation & media worksheets with batch previews',
        'Polucon equipment calibration factors CRUD and Google Maps customer locator',
        'Pwani Oil Livewire audit logs, active/archived certifications, and SQLite test fixes',
      ],
      tech: ['Laravel', 'Livewire', 'MySQL', 'Bootstrap', 'Google Maps'],
      image: '/images/projects/polucon-lims.svg',
      demoUrl: null,
      githubUrl: null,
      featured: false,
    },
    {
      id: 'mini-lims',
      title: 'Mini LIMS',
      category: 'LIMS',
      tags: ['Full-Stack'],
      status: 'Open Source',
      shortDescription:
        'Open-source Laravel 12 & Livewire 4 LIMS with patients, auto-coded samples, lab tests, and audit logging.',
      description:
        'Clean open-source Laboratory Information Management System built with Laravel 12, Livewire 4, Tailwind CSS, and Spatie packages to manage patients, sample intake, laboratory tests, result verification, role permissions, and full audit trails.',
      architecture: [
        'Laravel 12 + Livewire 4 + Tailwind CSS + Breeze authentication',
        'Domain models: Patient, Sample (SMP-xxxx), LabTest (test_code), Result',
        'Policy-based RBAC via Spatie Permission and PatientPolicy',
        'Automated dirty-field audit trails via Spatie Activitylog and SoftDeletes',
      ],
      features: [
        'Auto-generated sample codes (SMP-0001) and lab test codes on creation',
        'Livewire Patients directory with live search and pagination',
        'Result verification tracking with reference ranges and verifier timestamps',
        'Seeded roles/permissions and activity logging across all core models',
      ],
      tech: [
        'Laravel 12',
        'Livewire 4',
        'Tailwind CSS',
        'Spatie RBAC',
        'SQLite',
      ],
      image: '/images/projects/mini-lims.svg',
      demoUrl: null,
      githubUrl: 'https://github.com/mulindijr/mini-lims',
      featured: false,
    },
    {
      id: 'tech-haven',
      title: 'Tech Haven',
      category: 'Full-Stack',
      status: 'Deployed',
      shortDescription:
        'A one-stop destination for the latest and greatest in electronic devices.',
      description:
        'Tech Haven is a one-stop destination for the latest and greatest in electronic devices. Our goal is to provide you with a seamless shopping experience, offering a wide range of products at competitive prices.',
      tech: ['React', 'Tailwind CSS', 'Express.js', 'MongoDB', 'Node.js'],
      image: '/images/projects/tech-haven.png',
      demoUrl: 'https://tech-haven-frontend.vercel.app/',
      githubUrl: 'https://github.com/mulindijr/Tech-Haven',
      featured: true,
    },
    {
      id: 'tech-haven-admin',
      title: 'Tech Haven Admin Panel',
      category: 'Full-Stack',
      status: 'Deployed',
      shortDescription:
        'All-in-one hub for managing sales, inventory, and customer insights behind the scenes.',
      description:
        'The Tech Haven Admin Panel is your all-in-one hub for managing everything behind the scenes. Built to be intuitive and efficient, it empowers administrators to effortlessly oversee sales, manage inventory, and gain insights from customer data all in one place.',
      tech: ['React', 'Tailwind CSS', 'Express.js', 'MongoDB', 'Node.js'],
      image: '/images/projects/tech-haven-admin.png',
      demoUrl: 'https://tech-haven-admin.vercel.app/',
      githubUrl: 'https://github.com/mulindijr/Tech-Haven/tree/main/admin',
      featured: false,
    },
    {
      id: 'hotelia',
      title: 'Hotelia Hotel',
      category: 'Frontend',
      status: 'Deployed',
      shortDescription:
        'Elegant rooms, instant bookings, dining reservations, and tailored hotel services.',
      description:
        'Hotelia makes every stay seamless and memorable. Explore elegant rooms, book stays instantly, reserve dining experiences, and enjoy tailored services crafted for your comfort. With Hotelia, convenience, luxury, and effortless booking come together in one place.',
      tech: ['React', 'Tailwind CSS'],
      image: '/images/projects/hotelia.png',
      demoUrl: 'https://hotelia-nine.vercel.app/',
      githubUrl: 'https://github.com/mulindijr/Hotelia.git',
      featured: true,
    },
    {
      id: 'hotelia-admin',
      title: 'Hotelia Admin Panel',
      category: 'Frontend',
      status: 'Open Source',
      shortDescription:
        'Multi-property PMS operations console with interactive tape chart, folio billing, housekeeping, and RBAC.',
      description:
        'Multi-hotel Property Management System (PMS) administration console built with React 19, Tailwind CSS v4, TanStack React Query, Recharts, and Zod — managing multi-property switching, tape chart availability with click-to-book, rate plans, pricing rules, housekeeping/maintenance queues, RBAC guards, and security audit logs.',
      architecture: [
        'React 19 + Vite 8 + Tailwind CSS v4 + TanStack React Query 5',
        'React Hook Form + Zod validation, Recharts analytics, and route-level lazy loading',
        'Multi-property HotelSwitcher synced via HotelContext & React Query',
        'PermissionRoute RBAC guards, Axios client, and collapsible sidebar navigation',
      ],
      features: [
        'Interactive tape chart availability matrix with click-to-book & fast-booking modal',
        'Booking lifecycle timeline, folio balance settlement banner, registration card & invoice PDFs',
        'Rate plans, pricing rules, housekeeping & maintenance operational queues',
        'Audit logs viewer, failed logins tab, conditional user unlock, and unified settings hub',
      ],
      tech: ['React 19', 'TanStack Query', 'Tailwind CSS', 'Recharts', 'Zod'],
      image: '/images/projects/hotelia-admin.svg',
      demoUrl: null,
      githubUrl: 'https://github.com/mulindijr/hotelia-admin',
      featured: false,
    },
    {
      id: 'hotelia-api',
      title: 'Hotelia API',
      category: 'Backend',
      status: 'Open Source',
      shortDescription:
        'Commercial-grade multi-tenant Laravel 13 PMS REST API with pessimistic booking locks, dynamic pricing, and 231 tests.',
      description:
        'Multi-tenant Property Management System (PMS) RESTful API built with Laravel 13 and PHP 8.3+ — powering multi-hotel reservations with pessimistic locking, rate plans & dynamic pricing rules, automated housekeeping triggers on checkout, DomPDF invoices/receipts, Spatie RBAC (5 roles, 45 permissions), Swagger docs, and audit trails.',
      architecture: [
        'Laravel 13 + PHP 8.3+ + Sanctum + Stancl Tenancy + scoped route bindings',
        'Spatie Permission (5 roles, 45 permissions), Activitylog (LogsAuditTrail), and QueryBuilder',
        'Pessimistic booking locks, PricingService, and queued domain event/notification listeners',
        'L5-Swagger OpenAPI docs, DomPDF invoice/receipt PDFs, and 231 PHPUnit 12 tests',
      ],
      features: [
        'Multi-hotel booking engine with overlap detection, rate plans, and checkout auto-HK tasks',
        'Auto-reconciled invoices, tax calculations, and DomPDF invoice & payment receipt downloads',
        'Housekeeping, maintenance workflows, availability matrix, and cached dashboard/report stats',
        'Account lockout (3 attempts), password history enforcement, per-device session revocation, and audit logs',
      ],
      tech: [
        'Laravel 13',
        'PHP 8.3',
        'Sanctum',
        'Stancl Tenancy',
        'Swagger',
        'PHPUnit',
      ],
      image: '/images/projects/hotelia-api.svg',
      demoUrl: null,
      githubUrl: 'https://github.com/mulindijr/hotelia-api',
      featured: false,
    },
    {
      id: 'etiba-training-college',
      title: 'Etiba Training College',
      category: 'Frontend',
      status: 'Deployed',
      shortDescription:
        'Practical, industry-driven skills training designed for real-world success.',
      description:
        'Etiba Training College empowers learners with practical, industry-driven skills designed for real-world success. From professional courses to hands-on training, Etiba provides a supportive environment where students can grow, excel, and build meaningful careers.',
      tech: ['React', 'Tailwind CSS'],
      image: '/images/projects/etiba.png',
      demoUrl: 'https://etibatrainingcollege.ac.ke/',
      githubUrl: 'https://github.com/mulindijr/etiba-training-college',
      featured: false,
    },
    {
      id: 'wakili-advocates',
      title: 'Wakili Advocates',
      category: 'Frontend',
      status: 'Deployed',
      shortDescription:
        'Modern legal services platform connecting clients with experienced lawyers.',
      description:
        'Wakili Advocates is a modern legal services platform designed to connect clients with experienced lawyers. It offers a user-friendly interface for booking consultations, accessing legal resources, and managing cases efficiently.',
      tech: ['React', 'Tailwind CSS'],
      image: '/images/projects/wakili.png',
      demoUrl: 'https://wakili-advocates.vercel.app/',
      githubUrl: 'https://github.com/mulindijr/wakili-advocates',
      featured: false,
    },
    {
      id: 'green-earth',
      title: 'Green Earth',
      category: 'Frontend',
      status: 'Deployed',
      shortDescription:
        'Platform promoting global environmental awareness and sustainability initiatives.',
      description:
        'Green Earth is a modern platform designed to promote global environmental awareness. It highlights reforestation, ocean cleanup, renewable energy, etc. It combines engaging content with a clean, accessible, and responsive design.',
      tech: ['React', 'Tailwind CSS'],
      image: '/images/projects/green-earth.png',
      demoUrl: 'https://green-earth-mu.vercel.app',
      githubUrl: 'https://github.com/mulindijr/green-earth',
      featured: false,
    },
    {
      id: 'urbanscape-engineering',
      title: 'UrbanScape Engineering Solutions',
      category: 'Full-Stack',
      status: 'Deployed',
      shortDescription:
        'Construction firm specializing in sustainable infrastructure across Kenya.',
      description:
        'Urban Scape Engineering Solutions is a modern construction firm specializing in sustainable infrastructure across Kenya. They deliver innovative solutions for residential, commercial, and civil projects with focus on efficiency, safety, and sustainability.',
      tech: ['React', 'Tailwind CSS', 'Nodemailer'],
      image: '/images/projects/urbanscape.png',
      demoUrl: 'https://urbanscapeengineering.com/',
      githubUrl: 'https://github.com/mulindijr/urban-scape-business',
      featured: false,
    },
    {
      id: 'medilab',
      title: 'Medilab',
      category: 'Frontend',
      status: 'Deployed',
      shortDescription:
        'Healthcare platform for reliable medical services, diagnostics, and personalized care.',
      description:
        'MediLab is a modern healthcare platform dedicated to providing reliable medical services, advanced diagnostics, and personalized care. MediLab ensures timely consultations and a patient-centered approach to health and wellness.',
      tech: ['React', 'Vanilla CSS'],
      image: '/images/projects/medilab.png',
      demoUrl: 'https://medilab-hosp.vercel.app/',
      githubUrl: 'https://github.com/mulindijr/Medilab',
      featured: false,
    },
    {
      id: 'pizza-restaurant',
      title: 'Pizza Restaurant',
      category: 'Full-Stack',
      status: 'Open Source',
      shortDescription:
        'Full-stack app for managing pizza restaurants and their pizza menus.',
      description:
        'This is a full-stack web application for managing pizza restaurants. The application allows users to view a list of restaurants, see details of a specific restaurant, view available pizzas, and create new restaurant-pizza associations.',
      tech: ['React', 'Vanilla CSS', 'Python', 'Flask', 'SQL'],
      image: '/images/projects/pizza-restaurant.png',
      demoUrl: null,
      githubUrl: 'https://github.com/mulindijr/Pizza-Restaurants',
      featured: false,
    },
    {
      id: 'book-library',
      title: 'Book Library',
      category: 'Backend',
      status: 'Open Source',
      shortDescription:
        'Command-line application for managing a library of books, users, and genres.',
      description:
        'Book Library is a simple command-line application for managing a library of books. Users can add books, view their own books, delete books, delete users, and update user, book, or genre names. Only admins can view all users and their books.',
      tech: ['Python', 'SQLAlchemy'],
      image: '/images/projects/book-library.png',
      demoUrl: null,
      githubUrl: 'https://github.com/mulindijr/Book-Library',
      featured: false,
    },
  ],

  experience: [
    {
      id: 'exp-imara-lims',
      role: 'Full-Stack Software Engineer',
      company: 'Imara LIMS',
      location: 'imaralims.com',
      period: 'Enterprise System',
      type: 'Laravel & Livewire',
      url: 'https://imaralims.com',
      description:
        'Contributed to the development and maintenance of an enterprise Laboratory Information Management System (LIMS) used to streamline laboratory operations and sample workflows.',
      highlights: [
        'Developed and enhanced modules for laboratory processes, equipment management, reporting, and user administration.',
        'Built and maintained secure CRUD operations, database migrations, and reusable backend components.',
        'Collaborated with cross-functional teams to troubleshoot production issues, implement new features, and optimize system performance.',
        'Participated in code reviews, bug fixing, testing, and deployment activities while adhering to clean coding standards and best practices.',
      ],
      skills: ['Laravel', 'Livewire', 'MySQL', 'Bootstrap', 'PHP'],
    },
    {
      id: 'exp-lims-deployments',
      role: 'Full-Stack LIMS Engineer',
      company: 'KEWI, CSI AQM/ESH & Multi-Lab LIMS',
      location: 'Nairobi, Kenya',
      period: 'Enterprise Delivery',
      type: 'Laravel 12 & Livewire',
      url: 'https://github.com/mulindijr/mini-lims',
      description:
        'Engineered specialized Laboratory Information Management System modules across KEWI, CSI, Polucon, KEBS, Fivet, Pwani Oil, and open-source Mini LIMS.',
      highlights: [
        'KEWI Water LIMS: Built tokenized Customer Portal sample submissions, water monitoring API integration, segregation-of-duties invoice approvals, and DomPDF payment receipts.',
        'CSI AQM & ESH LIMS: Implemented Air Quality Monitoring source points, sampling trains, readiness validation services, digitized sampling PDFs, and ESH CAPA & safety training modules.',
        'Polucon, KEBS, Fivet & Pwani Oil: Delivered lab storage slot tracking, Aspergillus isolation & media worksheets, equipment calibration factors, Google Maps facility selection, and Livewire audit logs.',
        'Mini LIMS: Built an open-source Laravel 12 + Livewire 4 LIMS with auto-coded SMP-xxxx samples, Spatie RBAC policies, and activity logging.',
      ],
      skills: [
        'Laravel 12',
        'Livewire 4',
        'MySQL',
        'Sanctum',
        'DomPDF',
        'Spatie RBAC',
      ],
    },
    {
      id: 'exp-imara-erp-pos',
      role: 'Full-Stack ERP, POS & API Engineer',
      company: 'ImaraERP & POS',
      location: 'Nairobi, Kenya',
      period: 'Enterprise Delivery',
      type: 'Laravel & M-Pesa',
      description:
        'Built and scaled an enterprise retail & wholesale ERP, multi-branch POS, accounting suite, and headless e-commerce Shop API (deployed for Vawa Scents).',
      highlights: [
        'Engineered the headless Shop REST API with retail & wholesale pricing tiers, dynamic scents CRUD, smart cart validation, and optimized SQL stock queries.',
        'Integrated Safaricom Daraja M-Pesa STK Push payments, webhook callbacks, and checkout flows for both POS counters and online orders.',
        'Built real-time Manager/Admin discount approval tokens, cash register denomination reconciliation, FIFO inventory costing, and auto-print 80mm/58mm thermal receipts.',
      ],
      skills: [
        'Laravel',
        'MySQL',
        'M-Pesa Daraja',
        'REST API',
        'Passport',
        'ESC/POS',
      ],
    },
    {
      id: 'exp-hotelia',
      role: 'Full-Stack Architect & Developer',
      company: 'Hotelia PMS (Hotelia, Admin Panel & API)',
      location: 'hotelia-nine.vercel.app',
      period: 'In Development',
      type: 'Laravel 13 & React 19',
      url: 'https://hotelia-nine.vercel.app/',
      description:
        'Architected the three-part Hotelia Multi-Hotel Property Management System (PMS): guest booking site, React 19 operations console, and multi-tenant Laravel 13 REST API.',
      highlights: [
        'Hotelia API: Built a multi-tenant Laravel 13 REST API with Sanctum auth, Stancl Tenancy, pessimistic booking locks, PricingService rate plans & rules, auto-created housekeeping tasks on checkout, DomPDF invoices/receipts, Spatie RBAC (5 roles, 45 permissions), Swagger docs, and 231 PHPUnit tests.',
        'Hotelia Admin Panel: Built a React 19 + TanStack Query + Tailwind v4 PMS console with multi-property HotelSwitcher, interactive tape chart availability grid, folio settlement banner, RBAC PermissionRoute guards, Recharts analytics, and audit/failed-login logs.',
        'Hotelia Guest Portal: Designed the guest-facing hotel browsing, room availability calendar, and online booking experience.',
      ],
      skills: [
        'Laravel 13',
        'React 19',
        'TanStack Query',
        'Stancl Tenancy',
        'Sanctum',
        'Tailwind CSS',
      ],
    },
    {
      id: 'exp-tech-haven',
      role: 'Full-Stack MERN Developer',
      company: 'Tech Haven E-Commerce & Admin Panel',
      location: 'tech-haven-frontend.vercel.app',
      period: 'Deployed',
      type: 'MERN Stack',
      url: 'https://tech-haven-frontend.vercel.app/',
      description:
        'Built a full-stack e-commerce platform and companion administrative dashboard for managing electronic device products, inventory, and orders.',
      highlights: [
        'Developed secure user authentication, shopping cart, checkout, order management, and payment processing functionalities.',
        'Implemented an administrative dashboard for product, category, inventory, and order management.',
        'Integrated Stripe payment gateway and Cloudinary for image storage and optimization.',
      ],
      skills: [
        'MongoDB',
        'Express.js',
        'React',
        'Node.js',
        'Tailwind CSS',
        'Stripe',
      ],
    },
    {
      id: 'exp-client-sites',
      role: 'Freelance Full-Stack Web Developer',
      company: 'Client & Institutional Platforms',
      location: 'Ruiru / Nairobi, Kenya',
      period: 'Production',
      type: 'Client Delivery',
      url: 'https://etibatrainingcollege.ac.ke/',
      description:
        'Delivered responsive websites and backend integrations for educational, legal, engineering, and healthcare organizations.',
      highlights: [
        'Etiba Training College: Built responsive interfaces showcasing academic programs, admissions, and college news integrated with Laravel backend APIs.',
        'UrbanScape Engineering Solutions: Developed modern corporate layouts with reusable UI components and dynamic Nodemailer contact workflows.',
        'Wakili Advocates & Medilab: Designed accessible, mobile-friendly user interfaces with React, Tailwind CSS, and Vanilla CSS.',
      ],
      skills: ['React', 'Tailwind CSS', 'Laravel', 'Nodemailer', 'Vanilla CSS'],
    },
  ],

  education: [
    {
      id: 'edu-1',
      degree: 'Bachelor of Science in Information Technology (BSc IT)',
      institution: 'Mount Kenya University',
      period: '2021 — 2025',
      honors: 'Degree',
      details:
        'Undergraduate degree in Information Technology covering software engineering, databases, systems architecture, and networking.',
    },
    {
      id: 'edu-2',
      degree: 'Certificate in Software Engineering (Fullstack Development)',
      institution: 'Moringa School',
      period: '2023 — 2024',
      honors: 'Certificate',
      details:
        'Hands-on software engineering program covering JavaScript, React, Python, Flask, SQL, and collaborative Git workflows.',
    },
    {
      id: 'edu-3',
      degree: 'Kenya Certificate of Secondary Education (KCSE)',
      institution: 'Teremi High School',
      period: '2016 — 2019',
      honors: 'KCSE',
    },
    {
      id: 'edu-4',
      degree: 'Kenya Certificate of Primary Education (KCPE)',
      institution: 'Shikuku Primary School',
      period: '2005 — 2015',
      honors: 'KCPE',
    },
  ],

  services: [
    {
      id: 'srv-frontend',
      title: 'Frontend Engineering',
      icon: 'Monitor',
      description:
        'Building fast, responsive, and accessible user interfaces, admin consoles, and component systems using React, Next.js, TypeScript, Tailwind CSS, and Livewire.',
      deliverables: [
        'React & Next.js',
        'Admin Dashboards',
        'Tailwind CSS',
        'Livewire UI',
      ],
    },
    {
      id: 'srv-backend',
      title: 'Backend Development',
      icon: 'Server',
      description:
        'Architecting scalable server-side systems, multi-tenant platforms, RBAC security, background queues, and relational or NoSQL databases with Laravel, Node.js, and Python.',
      deliverables: [
        'Laravel & PHP',
        'Node.js & Express',
        'Python & Flask',
        'MySQL & MongoDB',
      ],
    },
    {
      id: 'srv-api',
      title: 'API Design & Integrations',
      icon: 'Network',
      description:
        'Designing versioned RESTful APIs and integrating payment gateways (Safaricom M-Pesa Daraja, Stripe), authentication (Sanctum, JWT), maps, email, and automated PDF/Excel pipelines.',
      deliverables: [
        'Versioned REST APIs',
        'M-Pesa & Stripe',
        'Sanctum & Swagger',
        'PDF & Email Flows',
      ],
    },
    {
      id: 'srv-enterprise',
      title: 'Enterprise Systems (LIMS, ERP & PMS)',
      icon: 'Database',
      description:
        'Developing and customizing domain-heavy operational software including Laboratory Information Management Systems (LIMS), Retail ERP & POS, and multi-property Hotel PMS.',
      deliverables: [
        'LIMS Platforms',
        'Retail ERP & POS',
        'Hotel PMS',
        'Audit Logs & RBAC',
      ],
    },
    {
      id: 'srv-1',
      title: 'Web Development',
      icon: 'Code2',
      description:
        'End-to-end development of modern websites and web applications, ensuring every product is functional, user-friendly, and visually polished across devices.',
      deliverables: [
        'Full-Stack Apps',
        'Responsive Layouts',
        'SEO-Ready Builds',
      ],
    },
    {
      id: 'srv-4',
      title: 'AI Solutions',
      icon: 'Bot',
      description:
        'I can help you leverage AI to drive growth and innovation, from chatbots and virtual assistants to predictive analytics and machine learning solutions that transform your business.',
      deliverables: [
        'AI Chatbots',
        'Workflow Automation',
        'Predictive Analytics',
      ],
    },
    {
      id: 'srv-2',
      title: 'Graphic Design',
      icon: 'Palette',
      description:
        'Designing captivating visuals, logos, and promotional materials that perfectly represent your brand and capture your audience’s attention.',
      deliverables: ['Brand Visuals', 'Logos', 'Promotional Media'],
    },
    {
      id: 'srv-3',
      title: 'Content Writing',
      icon: 'PenTool',
      description:
        'Producing high-quality, engaging, and SEO-friendly content that resonates with your audience and supports your brand goals.',
      deliverables: ['SEO Copywriting', 'Technical Content', 'Brand Messaging'],
    },
    {
      id: 'srv-5',
      title: 'Digital Marketing',
      icon: 'TrendingUp',
      description:
        'Helping your business grow by leveraging SEO, PPC, email campaigns, and analytics to boost online visibility and drive results.',
      deliverables: ['SEO & Analytics', 'Email Campaigns', 'PPC Strategy'],
    },
    {
      id: 'srv-6',
      title: 'Social Media Management',
      icon: 'Share2',
      description:
        'Elevating your social media presence through strategic planning, content creation, and community engagement to grow your brand online.',
      deliverables: [
        'Content Planning',
        'Community Engagement',
        'Brand Growth',
      ],
    },
  ],
};
