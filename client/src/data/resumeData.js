export const resumeData = {
  brand: {
    title: 'MAHIMON PM',
    subtitle: 'Beyond the Code',
    role: 'Software Engineer',
    tagline: 'ENGINEERING IDEAS INTO REALITY.',
    location: 'Changanassery, Kerala, India',
    experience: '3+ Years',
    email: 'mahimonpm@gmail.com',
    phone: '+91 9744920621',
    resumePdfPath: '/Mahimon_PM_Resume.pdf',
    // Optional social links — populate when supplied by the résumé owner
    socials: {
      linkedin: '',
      github: '',
    },
  },

  introLines: [
    'EVERY INNOVATION BEGINS WITH AN IDEA.',
    'EVERY CHALLENGE HAS A SOLUTION.',
    'THIS IS MY STORY.',
  ],

  chapters: [
    { id: 'protagonist', number: '01', label: 'The Protagonist' },
    { id: 'origin', number: '02', label: 'The Origin' },
    { id: 'arsenal', number: '03', label: 'The Arsenal' },
    { id: 'journey', number: '04', label: 'The Journey' },
    { id: 'missions', number: '05', label: 'The Missions' },
    { id: 'foundation', number: '06', label: 'The Foundation' },
    { id: 'beyond', number: '07', label: 'Beyond Work' },
    { id: 'finale', number: '08', label: 'The Future' },
  ],

  protagonist: {
    headline: 'ENGINEERING IDEAS INTO REALITY.',
    focusSummary:
      'Architecting scalable enterprise web applications, resilient backend workflows, and high-integrity Microsoft SQL Server database systems.',
    highlights: [
      { label: 'Core Focus', value: 'Enterprise Web & Backend Systems' },
      { label: 'Architecture', value: 'Database Design & Query Optimization' },
      { label: 'Base', value: 'Changanassery, Kerala, India' },
      { label: 'Tenure', value: '3+ Years in Production Software' },
    ],
  },

  origin: {
    chapterTitle: 'The Origin',
    lead: 'Precision in architecture. Clarity in code. Reliability at scale.',
    paragraphs: [
      'Mahimon PM is a detail-oriented Software Engineer with over three years of experience designing, developing, and maintaining scalable web applications using VB.NET, ASP.NET MVC, C#, JavaScript, and SQL Server.',
      'Experienced in frontend and backend development, database architecture, performance optimization, debugging, and enterprise software development.',
      'Passionate about learning new technologies and building high-quality, user-centric software solutions.',
    ],
    architectureNodes: [
      {
        id: 'ui',
        layer: 'Presentation Layer',
        tech: 'HTML • CSS • Bootstrap • jQuery • JavaScript',
        role: 'Responsive enterprise interfaces and client-side workflows',
      },
      {
        id: 'app',
        layer: 'Application & MVC Layer',
        tech: 'ASP.NET MVC • C# • VB.NET',
        role: 'Structured controllers, business rules, and modular services',
      },
      {
        id: 'data',
        layer: 'Data Access Layer',
        tech: 'ADO.NET • Entity Framework',
        role: 'Reliable transactional persistence and clean data mapping',
      },
      {
        id: 'db',
        layer: 'Database & Hosting Core',
        tech: 'Microsoft SQL Server • SSMS • IIS',
        role: 'Optimized queries, indexing, stored procedures, and deployment',
      },
    ],
  },

  arsenal: {
    chapterTitle: 'The Arsenal',
    subtitle: 'Verified technical stack and engineering disciplines forged in production environments.',
    categories: [
      {
        id: 'languages',
        name: 'Programming Languages',
        accent: '#ff2432',
        description: 'Core languages used across enterprise applications, scripting, and foundational systems.',
        skills: ['VB.NET', 'C#', 'JavaScript', 'Python', 'C', 'C++'],
      },
      {
        id: 'frameworks',
        name: 'Frameworks',
        accent: '#ff4d3d',
        description: 'Enterprise .NET web and data-access frameworks powering scalable applications.',
        skills: ['ASP.NET MVC', 'ADO.NET', 'Entity Framework'],
      },
      {
        id: 'frontend',
        name: 'Frontend Technologies',
        accent: '#f87171',
        description: 'UI foundations for clean, responsive, and maintainable business web interfaces.',
        skills: ['HTML', 'CSS', 'Bootstrap', 'jQuery'],
      },
      {
        id: 'database',
        name: 'Database',
        accent: '#dc2626',
        description: 'Relational database architecture, query tuning, and enterprise data integrity.',
        skills: ['Microsoft SQL Server'],
      },
      {
        id: 'tools',
        name: 'Tools and Platforms',
        accent: '#e5e7eb',
        description: 'Development, database administration, version control, and web hosting platforms.',
        skills: ['Visual Studio', 'SQL Server Management Studio', 'Git', 'IIS'],
      },
      {
        id: 'professional',
        name: 'Professional Skills',
        accent: '#9ca3af',
        description: 'Engineering mindset for cross-functional delivery and production dependability.',
        skills: ['Analytical thinking', 'Problem solving', 'Team collaboration', 'Adaptability'],
      },
    ],
  },

  journey: [
    {
      id: 'anvin',
      act: 'ACT II — CURRENT CHAPTER',
      company: 'Anvin Infosystems',
      role: 'Software Engineer',
      period: 'December 2024 – Present',
      status: 'Active Role',
      stack: ['VB.NET', 'ASP.NET MVC', 'C#', 'JavaScript', 'SQL Server', 'IIS'],
      summary:
        'Engineering and evolving enterprise web applications with an emphasis on backend scalability, SQL performance, and dependable release quality.',
      responsibilities: [
        'Development and maintenance of enterprise web applications.',
        'VB.NET, ASP.NET MVC, C# and JavaScript development.',
        'SQL query optimization and backend workflow improvements.',
        'Cross-functional team collaboration.',
        'Code reviews, debugging and deployment.',
        'System enhancements and feature upgrades.',
      ],
      visualTheme: 'enterprise-grid',
    },
    {
      id: 'muziris',
      act: 'ACT I — THE PROVING GROUND',
      company: 'Muziris Softtech Pvt. Ltd.',
      role: 'Programmer',
      period: 'June 2022 – November 2024',
      status: '2 Years 6 Months',
      stack: ['VB.NET', 'Microsoft SQL Server', 'ADO.NET', 'Excel Integration'],
      summary:
        'Built and maintained mission-critical Agromis business modules, custom operational workflows, and production support systems.',
      responsibilities: [
        'Development and support of Agromis application modules.',
        'VB.NET and SQL Server development.',
        'Production coffee management module.',
        'Incentive processing module.',
        'Excel data import functionality.',
        'Production support and troubleshooting.',
      ],
      visualTheme: 'agromis-pulse',
    },
  ],

  missions: [
    {
      id: 'enterprise-web',
      code: 'MISSION 01',
      genre: 'ENTERPRISE ARCHITECTURE',
      title: 'Enterprise Web Applications',
      tagline: 'Scalable full-stack systems engineered for continuous business operations.',
      organization: 'Anvin Infosystems',
      summary:
        'Scalable enterprise applications developed using ASP.NET MVC, VB.NET, C#, JavaScript and SQL Server.',
      technologies: ['ASP.NET MVC', 'VB.NET', 'C#', 'JavaScript', 'Microsoft SQL Server', 'IIS'],
      responsibilities: [
        'Designed, developed, and maintained enterprise web application modules.',
        'Optimized SQL Server queries and backend processing workflows.',
        'Participated in code reviews, debugging, and production deployments.',
        'Delivered ongoing system enhancements and feature upgrades aligned with business needs.',
      ],
      artType: 'enterprise',
    },
    {
      id: 'agromis',
      code: 'MISSION 02',
      genre: 'CORE PLATFORM',
      title: 'Agromis',
      tagline: 'Reliable application modules built for real-world operational continuity.',
      organization: 'Muziris Softtech Pvt. Ltd.',
      summary:
        'Application module development and maintenance using VB.NET and SQL Server.',
      technologies: ['VB.NET', 'Microsoft SQL Server', 'ADO.NET', 'Visual Studio'],
      responsibilities: [
        'Developed and supported core application modules across the Agromis platform.',
        'Maintained database integrity and transactional reliability in SQL Server.',
        'Handled production support, debugging, and troubleshooting to uphold system reliability.',
        'Collaborated closely with senior developers and project leads to meet delivery timelines.',
      ],
      artType: 'agromis',
    },
    {
      id: 'coffee-management',
      code: 'MISSION 03',
      genre: 'OPERATIONS MODULE',
      title: 'Production Coffee Management',
      tagline: 'Custom operational module tailored for structured production tracking.',
      organization: 'Muziris Softtech Pvt. Ltd.',
      summary:
        'Custom production management module developed for business operations.',
      technologies: ['VB.NET', 'Microsoft SQL Server', 'SSMS'],
      responsibilities: [
        'Engineered custom production coffee management workflows within the Agromis ecosystem.',
        'Structured SQL Server tables and queries to support operational records.',
        'Supported live production operations with targeted troubleshooting and refinements.',
      ],
      artType: 'coffee',
    },
    {
      id: 'incentive-processing',
      code: 'MISSION 04',
      genre: 'WORKFLOW ENGINE',
      title: 'Incentive Processing',
      tagline: 'Structured business logic automating incentive calculation workflows.',
      organization: 'Muziris Softtech Pvt. Ltd.',
      summary:
        'Software module supporting incentive processing workflows.',
      technologies: ['VB.NET', 'Microsoft SQL Server', 'Stored Procedures'],
      responsibilities: [
        'Implemented incentive processing business rules and structured calculation flows.',
        'Validated data consistency between operational records and SQL Server outputs.',
        'Maintained module accuracy and reliability during production cycles.',
      ],
      artType: 'incentive',
    },
    {
      id: 'excel-import',
      code: 'MISSION 05',
      genre: 'DATA PIPELINE',
      title: 'Excel Data Import',
      tagline: 'Bridging spreadsheet workflows directly into structured relational storage.',
      organization: 'Muziris Softtech Pvt. Ltd.',
      summary:
        'Data import functionality supporting Excel-based business workflows.',
      technologies: ['VB.NET', 'Microsoft SQL Server', 'Excel Data Processing'],
      responsibilities: [
        'Built Excel data import capabilities to streamline recurring business data ingestion.',
        'Handled parsing, validation, and safe persistence into SQL Server tables.',
        'Resolved edge-case data formatting issues through thorough debugging and support.',
      ],
      artType: 'excel',
    },
  ],

  foundation: [
    {
      year: '2021',
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Bishop Speechly College for Advanced Studies, Pallom',
      board: 'M.G. University',
      note: 'Undergraduate foundation in computer science, programming languages, and database systems.',
    },
    {
      year: '2018',
      degree: 'Higher Secondary Education (HSE)',
      institution: 'Ithithanam Higher Secondary School',
      board: 'Higher Secondary Board',
      note: 'Strengthened analytical thinking and core technical aptitude.',
    },
    {
      year: '2016',
      degree: 'SSLC',
      institution: 'Board of Public Examination',
      board: 'Kerala State Board',
      note: 'Secondary school milestone establishing academic discipline.',
    },
  ],

  beyondWork: {
    interests: [
      {
        id: 'music',
        title: 'Music',
        subtitle: 'Rhythm, Atmosphere & Creative Focus',
        description: 'Finding calm, cadence, and fresh perspective through soundscapes and melodies.',
        visual: 'music',
      },
      {
        id: 'driving',
        title: 'Driving',
        subtitle: 'Precision, Momentum & Open Roads',
        description: 'Embracing the focus of the highway, midnight lights, and the mechanics of motion.',
        visual: 'driving',
      },
      {
        id: 'travelling',
        title: 'Travelling',
        subtitle: 'New Horizons & Broad Perspectives',
        description: 'Exploring new places, landscapes, and cultures beyond the screen.',
        visual: 'travelling',
      },
    ],
    languages: [
      { name: 'English', script: 'EN' },
      { name: 'Malayalam', script: 'മലയാളം' },
      { name: 'Tamil', script: 'தமிழ்' },
    ],
  },

  finale: {
    heading: 'THE NEXT GREAT STORY STARTS HERE.',
    subtext:
      'Open to impactful software engineering conversations, enterprise web architecture challenges, and meaningful collaborations.',
    credits: [
      'CREATED WITH PASSION',
      'MAHIMON PM',
      'SOFTWARE ENGINEER',
    ],
  },
}
