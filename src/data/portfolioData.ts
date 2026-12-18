export type ProjectCategory =
  | 'Web Development'
  | 'Cybersecurity'
  | 'AI & Automation';

export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: ProjectCategory;
  status: string;
  tagline: string;
  overview: string;
  problemStatement: string;
  approach: string;
  solution: string;
  keyFeatures: string[];
  technicalArchitecture: string;
  stack: string[];
  challengesFaced: string;
  whatILearned: string;
  githubUrl: string | null;
  liveUrl: string | null;
  accent: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface AchievementItem {
  event: string;
  role: string;
  projectOrFocus: string;
  year: string;
  contribution: string;
  skills: string[];
  evidenceUrl?: string | null;
}

export interface JourneyStep {
  phase: string;
  title: string;
  description: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Gopal Kumar',
    monogram: 'GK',
    positioning: 'B.Tech CSE (AI/ML) Student | Full-Stack & Python Developer | Cybersecurity Enthusiast',
    availability: 'Open to Internships & Entry-Level SDE Roles',
    headline: 'Hi, I’m Gopal Kumar.',
    subheadline:
      'Building Digital Experiences. Exploring Cybersecurity. Solving Real-World Problems.',
    intro:
      'Second-year B.Tech Computer Science & Engineering (AI/ML) student at MIMIT Malout with hands-on experience building full-stack web applications, REST APIs, and a machine-learning-based network threat detection prototype.',
    avatar: '/avatar.jpg',
    resumeUrl: '/Gopal-Kumar-Resume.pdf' as string | null,
    email: 'gopalkumar977156@gmail.com',
    githubUrl: 'https://github.com/gopalkrdev',
    linkedinUrl: 'https://www.linkedin.com/in/gopal-kumar01/',
    brandUrl: 'https://ntechgopalji.odoo.com',
    location: 'Nawada, Bihar • MIMIT Malout, Punjab, India',
    heroCards: [
      { title: 'B.Tech CSE (AI/ML)', detail: 'MIMIT Malout • PTU (2025–2029)' },
      { title: 'Full-Stack & Python', detail: 'React, Next.js, Node.js, FastAPI' },
      { title: 'Cybersecurity & ML', detail: 'PassiveShield • Isolation Forest' },
      { title: 'C++ & DSA Practice', detail: 'github.com/gopalkrdev/cpp-dsa' },
    ],
  },

  about: {
    heading: 'More Than Just Writing Code.',
    paragraphs: [
      'I’m a second-year B.Tech Computer Science & Engineering (AI/ML) student at MIMIT Malout, Punjab, focused on building practical full-stack applications, backend APIs, and security-oriented software.',
      'From engineering PassiveShield—a hybrid rule-based and Isolation Forest network threat detection prototype—to building PaperVault, TechPath B.Tech, and collaborating on NISAR SAR flood-mapping for NASA Space Apps Challenge 2026, I learn best by shipping real systems.',
      'I also run NTech Gopalji, a coding and edtech brand where I create technical content for B.Tech students and launched an e-commerce storefront.',
    ],
    pillars: [
      {
        number: '01',
        title: 'Engineering Mindset',
        description:
          'Strong foundation in C++, Python, Data Structures & Algorithms, OOP, and clean API design.',
      },
      {
        number: '02',
        title: 'Building & Experimenting',
        description:
          'Shipping full-stack platforms with Next.js, FastAPI, PostgreSQL, Docker, and WebSockets.',
      },
      {
        number: '03',
        title: 'Continuous Growth',
        description:
          'Actively participating in hackathons, ISRO IIRS coursework, and technical communities.',
      },
    ],
  },

  skillCategories: [
    {
      id: 'programming',
      title: 'Languages',
      subtitle: 'Core languages & DSA',
      items: ['C++', 'Python', 'JavaScript', 'C', 'Java', 'SQL', 'HTML', 'CSS'],
    },
    {
      id: 'frontend',
      title: 'Web & Backend',
      subtitle: 'Full-stack frameworks & real-time APIs',
      items: ['React', 'Next.js', 'Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'WebSockets'],
    },
    {
      id: 'database',
      title: 'Databases & ORM',
      subtitle: 'Relational & cloud data layers',
      items: ['PostgreSQL', 'SQLite', 'Supabase', 'Prisma ORM'],
    },
    {
      id: 'cybersecurity',
      title: 'AI/ML & Security',
      subtitle: 'Anomaly detection & data analysis',
      items: [
        'NumPy',
        'Pandas',
        'Isolation Forest',
        'Data Analysis',
        'Threat Detection Concepts',
      ],
    },
    {
      id: 'tools',
      title: 'Tools & Infrastructure',
      subtitle: 'Containers, version control & media',
      items: ['Git', 'GitHub', 'Docker', 'Docker Compose', 'VS Code', 'Cloudinary'],
    },
    {
      id: 'core',
      title: 'Core CS Concepts',
      subtitle: 'Engineering fundamentals',
      items: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming',
        'API Design',
        'Problem Solving',
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'passiveshield',
      title: 'PassiveShield',
      category: 'Cybersecurity',
      status: '6,584 flows/sec • 0.411 ms P95',
      tagline: 'Network Threat Detection Prototype with Hybrid ML & Real-Time WebSocket Alerts.',
      overview:
        'Built a network threat detection prototype that generates benign and simulated malicious network-flow data across six threat categories: DDoS, command-and-control beaconing, DNS tunneling, reconnaissance, and exfiltration.',
      problemStatement:
        'Detecting diverse network attack patterns in real time requires combining deterministic rules with anomaly detection without introducing high latency.',
      approach:
        'Paired rule-based heuristics with an Isolation Forest anomaly detector and FFT-based periodicity analysis to catch both volumetric and periodic beaconing attacks.',
      solution:
        'A FastAPI + WebSocket real-time threat monitoring prototype backed by SQLite and SHA-256 hash-chained event logging for tamper-evident audit trails.',
      keyFeatures: [
        'Hybrid rule-based + Isolation Forest anomaly detection with FFT periodicity analysis',
        'Real-time dashboard alerts streamed over WebSockets',
        'SHA-256 hash-chained event logging for log integrity',
        'Local synthetic benchmark: 5,000 flows at ~6,584 flows/sec with 0.411 ms P95 detection time',
      ],
      technicalArchitecture:
        'Python & NumPy flow-processing engine exposed via FastAPI REST & WebSocket endpoints, persisting tamper-evident SHA-256 chained logs in SQLite.',
      stack: ['Python', 'FastAPI', 'SQLite', 'NumPy', 'WebSockets', 'Isolation Forest'],
      challengesFaced:
        'Tuning anomaly thresholds and FFT periodicity windows to detect subtle C2 beaconing while maintaining sub-millisecond P95 detection latency.',
      whatILearned:
        'Practical anomaly detection pipelines, real-time WebSocket streaming, and cryptographic hash-chaining for security logs.',
      githubUrl: 'https://github.com/gopalkrdev',
      liveUrl: null,
      accent: '#06b6d4',
    },
    {
      id: 'papervault',
      title: 'PaperVault',
      category: 'AI & Automation',
      status: 'University Platform',
      tagline: 'PTU Previous-Year Question Paper Platform with AI-based topic pattern analysis.',
      overview:
        'Developed a platform for university previous-year question papers with AI-based topic pattern analysis to help PTU students prioritize exam preparation.',
      problemStatement:
        'Students spend hours hunting across scattered WhatsApp groups and folders for past question papers and struggle to identify high-frequency exam topics.',
      approach:
        'Centralized past papers with structured metadata and added topic-pattern analysis so students can focus on recurring concepts.',
      solution:
        'A React + Node.js web platform backed by Supabase for database/backend services and Cloudinary for reliable paper storage and delivery.',
      keyFeatures: [
        'Organized repository of PTU previous-year question papers',
        'AI-based topic pattern analysis to prioritize exam preparation',
        'Cloud media storage and fast PDF delivery via Cloudinary',
      ],
      technicalArchitecture:
        'React frontend connected to Node.js services, Supabase database, and Cloudinary asset storage.',
      stack: ['React', 'Node.js', 'Supabase', 'Cloudinary'],
      challengesFaced:
        'Structuring multi-semester paper metadata and extracting clean topic patterns across varied paper formats.',
      whatILearned:
        'Cloud asset management with Cloudinary, Supabase backend integration, and building for real student workflows.',
      githubUrl: 'https://github.com/gopalkrdev',
      liveUrl: 'https://frontend-coral-phi-55.vercel.app/',
      accent: '#3b82f6',
    },
    {
      id: 'autopatch-ai',
      title: 'AutoPatch AI',
      category: 'AI & Automation',
      status: 'Open-Source Repository',
      tagline: 'Automated vulnerability triage and AI-assisted patch suggestion workflow.',
      overview:
        'Explores combining static security checks with AI-assisted remediation suggestions to help developers spot and fix common code issues faster.',
      problemStatement:
        'Developers often miss avoidable security misconfigurations during rapid iteration when manual security review is delayed.',
      approach:
        'Built an automated workflow that flags common risk patterns and proposes reviewable remediation guidance.',
      solution:
        'A developer-focused pipeline pairing rule-based security analysis with readable fix suggestions.',
      keyFeatures: [
        'Automated scan summary highlighting potential security weaknesses',
        'Human-reviewable patch suggestions with clear explanations',
        'Developer-friendly issue categorization',
      ],
      technicalArchitecture:
        'Python analysis runner paired with an interactive review workflow for inspecting findings and suggested patches.',
      stack: ['Python', 'JavaScript', 'Node.js', 'AI Integration'],
      challengesFaced:
        'Minimizing false positives while keeping suggested fixes safe for developer review.',
      whatILearned:
        'Static analysis rules and why human-in-the-loop validation is essential for automated security tooling.',
      githubUrl: 'https://github.com/gopalkrdev/autopatch-ai',
      liveUrl: null,
      accent: '#3b82f6',
    },
    {
      id: 'techpath-btech',
      title: 'TechPath B.Tech',
      category: 'Web Development',
      status: 'Full-Stack Platform',
      tagline: 'Database-backed full-stack learning platform with Next.js, Prisma, PostgreSQL & Docker.',
      overview:
        'Set up a database-backed learning platform with separate web and API applications, PostgreSQL via Docker Compose, and Prisma schema and seed workflows.',
      problemStatement:
        'Structured B.Tech learning portals need clean separation between frontend, API, and reproducible database environments.',
      approach:
        'Architected a decoupled web + API setup with containerized PostgreSQL and deterministic Prisma seed scripts.',
      solution:
        'A full-stack learning platform supporting subject-wise and lesson-based learning content with automated database synchronization.',
      keyFeatures: [
        'Separated Next.js web and Node.js API applications',
        'Containerized PostgreSQL database managed via Docker Compose',
        'Prisma ORM schema, migrations, and seed-data workflows for subjects & lessons',
      ],
      technicalArchitecture:
        'Next.js frontend communicating with a Node.js API server, backed by PostgreSQL running in Docker and managed through Prisma ORM.',
      stack: ['Next.js', 'Node.js', 'Prisma', 'PostgreSQL', 'Docker'],
      challengesFaced:
        'Coordinating schema migrations and seed-data synchronization cleanly between local Docker containers and API services.',
      whatILearned:
        'Multi-service full-stack architecture, Docker Compose workflows, and relational modeling with Prisma.',
      githubUrl: 'https://github.com/gopalkrdev',
      liveUrl: null,
      accent: '#14b8a6',
    },
    {
      id: 'sarvatra',
      title: 'SARvatra (Team SARvatra Labs)',
      category: 'AI & Automation',
      status: 'NASA Space Apps Challenge 2026',
      tagline: 'NISAR SAR flood-extent mapping tool working through cloud cover (Sivasagar, Assam).',
      overview:
        'Collaborated as a member of a 6-member team at NASA Space Apps Challenge 2026 to build a flood-extent mapping tool from NISAR radar (SAR) data that works through cloud cover, with a case study on Sivasagar, Assam.',
      problemStatement:
        'During monsoon floods, optical satellite imagery is obstructed by dense cloud cover, delaying emergency flood-extent assessment.',
      approach:
        'Processed Synthetic Aperture Radar (SAR) data using Python geospatial libraries to detect water-extent changes independent of weather.',
      solution:
        'A React and FastAPI tool processing HDF5/GeoTIFF SAR imagery via h5py and rasterio to visualize flood-affected regions.',
      keyFeatures: [
        'Cloud-penetrating flood-extent mapping concept using NISAR SAR data',
        'Real-world regional case study focused on Sivasagar, Assam',
        'Python geospatial pipeline (h5py, rasterio) served via FastAPI to React',
      ],
      technicalArchitecture:
        'Python/FastAPI backend processing SAR radar arrays with h5py and rasterio, paired with an interactive React visualization frontend.',
      stack: ['React', 'FastAPI', 'Python', 'h5py', 'rasterio'],
      challengesFaced:
        'Handling large radar raster datasets and translating geospatial flood masks into an intuitive web interface within hackathon timelines.',
      whatILearned:
        'Geospatial Python tooling (h5py, rasterio), interdisciplinary teamwork, and building under global hackathon deadlines.',
      githubUrl: 'https://github.com/gopalkrdev',
      liveUrl: 'https://frontend-coral-phi-55.vercel.app/',
      accent: '#3b82f6',
    },
    {
      id: 'autopatch-ai',
      title: 'AutoPatch AI',
      category: 'AI & Automation',
      status: 'Open-Source Repository',
      tagline: 'Automated vulnerability triage and AI-assisted patch suggestion workflow.',
      overview:
        'Explores combining static security checks with AI-assisted remediation suggestions to help developers spot and fix common code issues faster.',
      problemStatement:
        'Developers often miss avoidable security misconfigurations during rapid iteration when manual security review is delayed.',
      approach:
        'Built an automated workflow that flags common risk patterns and proposes reviewable remediation guidance.',
      solution:
        'A developer-focused pipeline pairing rule-based security analysis with readable fix suggestions.',
      keyFeatures: [
        'Automated scan summary highlighting potential security weaknesses',
        'Human-reviewable patch suggestions with clear explanations',
        'Developer-friendly issue categorization',
      ],
      technicalArchitecture:
        'Python analysis runner paired with an interactive review workflow for inspecting findings and suggested patches.',
      stack: ['Python', 'JavaScript', 'Node.js', 'AI Integration'],
      challengesFaced:
        'Minimizing false positives while keeping suggested fixes safe for developer review.',
      whatILearned:
        'Static analysis rules and why human-in-the-loop validation is essential for automated security tooling.',
      githubUrl: 'https://github.com/gopalkrdev/autopatch-ai',
      liveUrl: null,
      accent: '#3b82f6',
    },
    {
      id: 'cpp-dsa',
      title: 'C++ DSA Practice Repository',
      category: 'Web Development',
      status: 'Public Repository',
      tagline: 'Structured C++ problem-solving implementations across core data structures & algorithms.',
      overview:
        'Maintain a public GitHub repository of C++ problem-solving implementations covering arrays, strings, recursion, searching, sorting, linked lists, stacks, and queues.',
      problemStatement:
        'Building strong algorithmic fluency for technical interviews requires consistent, well-organized implementations of foundational data structures.',
      approach:
        'Documented clean, modular C++ solutions organized by topic for rapid revision and interview preparation.',
      solution:
        'An actively maintained open repository showcasing C++ fundamentals, time/space complexity awareness, and problem-solving discipline.',
      keyFeatures: [
        'Covers arrays, strings, recursion, searching, and sorting algorithms',
        'Core data structures including linked lists, stacks, and queues',
        'Clean, readable C++ implementations on GitHub',
      ],
      technicalArchitecture:
        'Topic-organized C++ source files version-controlled on GitHub.',
      stack: ['C++', 'Data Structures', 'Algorithms', 'Git', 'GitHub'],
      challengesFaced:
        'Optimizing brute-force solutions into cleaner O(n log n) or O(n) approaches across edge cases.',
      whatILearned:
        'Memory-conscious C++ coding, pointer manipulation, and systematic debugging.',
      githubUrl: 'https://github.com/gopalkrdev/cpp-dsa',
      liveUrl: null,
      accent: '#06b6d4',
    },
    {
      id: 'cyberkavach',
      title: 'CyberKavach',
      category: 'Cybersecurity',
      status: 'Rajasthan Police Hackathon 2026',
      tagline: 'Cybersecurity awareness, threat-check, and guided incident reporting prototype.',
      overview:
        'Conceptualized for Rajasthan Police Hackathon 2026 to help citizens identify common cyber threats and prepare structured digital incident reports.',
      problemStatement:
        'Users often struggle to spot phishing/scam patterns early and lack clear guidance on preserving evidence when reporting cybercrime.',
      approach:
        'Created a guided workflow combining suspicious-pattern checks with structured reporting checklists.',
      solution:
        'A web-based cybersecurity companion designed for rapid, jargon-free incident documentation.',
      keyFeatures: [
        'Guided cyber-incident reporting checklist',
        'Suspicious URL and scam-pattern inspection flow',
        'Accessible interface built for quick action',
      ],
      technicalArchitecture:
        'Modular frontend connected to validation endpoints for structured report summaries.',
      stack: ['React', 'JavaScript', 'Node.js', 'REST APIs'],
      challengesFaced:
        'Translating technical security checks into clear language for non-technical users.',
      whatILearned:
        'User-centered security design and rapid prototyping under hackathon constraints.',
      githubUrl: 'https://github.com/gopalkrdev',
      liveUrl: 'https://cyber-kavach-five.vercel.app/',
      accent: '#06b6d4',
    },
    {
      id: 'zero-trace',
      title: 'Zero Trace',
      category: 'Cybersecurity',
      status: 'Smart India Hackathon Project',
      tagline: 'Digital privacy and file metadata hygiene workflow concept.',
      overview:
        'Smart India Hackathon project exploring how users can inspect unintended metadata and minimize digital footprints before sharing files.',
      problemStatement:
        'Shared images and documents often carry hidden metadata that exposes sensitive user context.',
      approach:
        'Focused on making embedded metadata visible and actionable prior to external sharing.',
      solution:
        'An inspection-first workflow highlighting file metadata fields and guiding safer sharing practices.',
      keyFeatures: [
        'Metadata inspection flow for common file formats',
        'Clear privacy exposure summary before sharing',
        'Lightweight, privacy-respecting processing',
      ],
      technicalArchitecture:
        'Client interface paired with Python metadata-parsing utilities.',
      stack: ['Python', 'JavaScript', 'HTML', 'CSS'],
      challengesFaced:
        'Handling varied metadata schemas cleanly across different document and image formats.',
      whatILearned:
        'File metadata standards, privacy engineering, and threat modeling.',
      githubUrl: 'https://github.com/gopalkrdev',
      liveUrl: null,
      accent: '#14b8a6',
    },
  ] as ProjectCaseStudy[],

  achievements: [
    {
      event: 'Founder, NTech Gopalji – Coding & Edtech Brand',
      role: 'Founder & Developer',
      projectOrFocus: 'YouTube Channel, Edtech Website & E-Commerce Storefront',
      year: 'Ongoing',
      contribution:
        'Run a coding and edtech YouTube channel and website (ntechgopalji.odoo.com) creating content for B.Tech and programming students, and built & launched an e-commerce website under the NTech Gopalji brand.',
      skills: ['Web Development', 'Technical Content', 'Product Execution'],
      evidenceUrl: 'https://ntechgopalji.odoo.com',
    },
    {
      event: 'NASA Space Apps Challenge 2026',
      role: 'Developer (6-Member Team)',
      projectOrFocus: 'Team SARvatra Labs',
      year: '2026',
      contribution:
        'Built a flood-extent mapping tool using NISAR SAR radar data that works through cloud cover, with a regional case study on Sivasagar, Assam.',
      skills: ['React', 'FastAPI', 'Python', 'h5py', 'rasterio'],
      evidenceUrl: null,
    },
    {
      event: 'Google Student Ambassador Program',
      role: 'Student Ambassador',
      projectOrFocus: 'Campus Tech Community',
      year: '2026',
      contribution:
        'Representing student developer initiatives and encouraging peer participation in practical software engineering.',
      skills: ['Leadership', 'Developer Community', 'Communication'],
      evidenceUrl: null,
    },
    {
      event: 'Rajasthan Police Hackathon 2026',
      role: 'Participant & Developer',
      projectOrFocus: 'CyberKavach',
      year: '2026',
      contribution:
        'Developed the CyberKavach prototype focused on cyber-threat awareness and structured digital incident reporting.',
      skills: ['Cybersecurity', 'React', 'Rapid Prototyping'],
      evidenceUrl: null,
    },
    {
      event: 'Smart India Hackathon',
      role: 'Participant & Developer',
      projectOrFocus: 'Zero Trace',
      year: '2025–2026',
      contribution:
        'Worked on the Zero Trace concept exploring file metadata inspection and digital privacy hygiene.',
      skills: ['Python', 'Privacy Engineering', 'Team Collaboration'],
      evidenceUrl: null,
    },
  ] as AchievementItem[],

  journey: [
    {
      phase: 'Phase 01',
      title: 'Started B.Tech CSE (AI/ML) at MIMIT Malout',
      description:
        'Enrolled in Computer Science & Engineering (AI/ML) under I.K. Gujral Punjab Technical University (2025–2029), building strong fundamentals in C, C++, Python, and DSA.',
    },
    {
      phase: 'Phase 02',
      title: 'Built Full-Stack & Database-Backed Web Apps',
      description:
        'Engineered full-stack projects including PaperVault (React, Supabase, Cloudinary) and TechPath B.Tech (Next.js, Node.js, Prisma, PostgreSQL, Docker).',
    },
    {
      phase: 'Phase 03',
      title: 'Combined ML & Cybersecurity in PassiveShield',
      description:
        'Built PassiveShield using FastAPI, NumPy, Isolation Forest, WebSockets, and SHA-256 hash-chained logging—benchmarking 5,000 flows at ~6,584 flows/sec.',
    },
    {
      phase: 'Phase 04',
      title: 'Launched NTech Gopalji & Competed in Hackathons',
      description:
        'Founded NTech Gopalji (coding/edtech channel & e-commerce site) and collaborated in NASA Space Apps Challenge 2026, Rajasthan Police Hackathon 2026, and Smart India Hackathon.',
    },
  ] as JourneyStep[],

  education: {
    degree: 'B.Tech, Computer Science & Engineering (AI/ML)',
    institution: 'Malout Institute of Management and Information Technology (MIMIT), Malout, Punjab',
    university: 'I.K. Gujral Punjab Technical University (PTU) • 2025 – 2029 (Expected)',
    status: 'Second Year (Ongoing)',
    certifications: [
      'Climate Change Induced Disasters (Online Course, Certificate of Participation) — Indian Institute of Remote Sensing (IIRS), ISRO, Dehradun | June 2026',
    ],
    interests: [
      'Full-Stack Web Development',
      'Backend & REST APIs',
      'Cybersecurity & Anomaly Detection',
      'AI / Machine Learning',
      'Data Structures & Algorithms (C++)',
    ],
  },
};
