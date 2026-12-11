// All portfolio content lives here. Every claim is either verifiable from a public
// repository / live site, or supplied directly by Sunaina; see README "Content sources".

export const SITE_URL = 'https://sunaina-yaseen.vercel.app'
export const CV_PATH = '/Sunaina_Yaseen_AI_ML_Engineer_CV.pdf'

export const PROFILE = {
  name: 'Sunaina Yaseen',
  title: 'AI/ML Engineer · Associate Software Engineer · Full-Stack Developer',
  location: 'Lahore, Pakistan',
  email: 'sunaina.yaseen561@gmail.com',
  phone: '+92 320 1436593',
  phoneHref: 'tel:+923201436593',
  whatsapp: '923201436593',
  linkedin: 'https://www.linkedin.com/in/sunaina-yaseen-160695277/',
  github: 'https://github.com/Sunainayaseen',
  githubUser: 'Sunainayaseen',
}

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
]

export const HERO = {
  eyebrow: 'Open to AI/ML & software engineering roles · Remote worldwide',
  headline: ['Building Intelligent Systems.', 'Engineering Scalable Software.'],
  sub: 'AI/ML Engineer & Full-Stack Developer specializing in Python, Computer Vision, LLM-powered applications, and modern web technologies.',
  focus: ['Python & REST APIs', 'Computer Vision · YOLOv8', 'LLMs & RAG', 'React · Next.js'],
}

export const ABOUT = {
  paragraphs: [
    'I’m an Associate Software Engineer and Computer Science graduate who builds intelligent software, combining AI/ML engineering with full-stack development.',
    'I work across the whole development lifecycle: turning requirements into a system design, building Python backends and REST APIs, writing responsive React front ends, integrating AI models, and deploying the result. My final-year project, GenSpark Builds, is a good example. It is a full e-commerce platform with a custom-trained YOLOv8 detector, a hardware-compatibility engine and an LLM build assistant, all wired into one Flask + React + MySQL system.',
    'I’m most interested in Computer Vision, Deep Learning, Large Language Models, Retrieval-Augmented Generation, AI automation and scalable software architecture. I enjoy taking a messy technical problem and turning it into a practical, reliable application.',
  ],
  facts: [
    { label: 'Based in', value: 'Lahore, Pakistan' },
    { label: 'Degree', value: 'BS Computer Science, 2026' },
    { label: 'Focus', value: 'AI/ML · Full-Stack' },
    { label: 'Open to', value: 'Remote & international roles' },
  ],
  principles: [
    { title: 'End-to-end ownership', desc: 'From the database schema and API contract to the UI and the deployment, I build systems that work as a whole.' },
    { title: 'AI where it earns its place', desc: 'Models are wired into real workflows with validation and fallbacks, not bolted on as a demo.' },
    { title: 'Honest engineering', desc: 'Clear documentation, reproducible setups, tests where they matter, and no invented numbers.' },
  ],
}

// `verified: true` = used in code that is public on GitHub or in a live project linked on this page.
export const SKILL_GROUPS = [
  {
    id: 'lang',
    title: 'Programming',
    icon: 'code',
    items: [
      { name: 'Python', verified: true },
      { name: 'JavaScript', verified: true },
      { name: 'TypeScript', verified: true },
      { name: 'SQL', verified: true },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'server',
    items: [
      { name: 'FastAPI', verified: true },
      { name: 'Flask', verified: true },
      { name: 'REST APIs', verified: true },
      { name: 'JWT Auth & RBAC', verified: true },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'layout',
    items: [
      { name: 'React.js', verified: true },
      { name: 'Next.js', verified: true },
      { name: 'Vite', verified: true },
      { name: 'Tailwind CSS', verified: true },
      { name: 'HTML5', verified: true },
      { name: 'CSS3', verified: true },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    icon: 'brain',
    items: [
      { name: 'Machine Learning Fundamentals' },
      { name: 'Deep Learning' },
      { name: 'Computer Vision', verified: true },
      { name: 'YOLOv8', verified: true },
      { name: 'Natural Language Processing' },
      { name: 'Large Language Models', verified: true },
      { name: 'Retrieval-Augmented Generation' },
      { name: 'LangChain' },
      { name: 'LangGraph' },
    ],
  },
  {
    id: 'ml',
    title: 'AI/ML Frameworks & Libraries',
    icon: 'layers',
    items: [
      { name: 'PyTorch' },
      { name: 'TensorFlow' },
      { name: 'Keras' },
      { name: 'scikit-learn' },
      { name: 'Ultralytics', verified: true },
      { name: 'OpenCV' },
      { name: 'Hugging Face Transformers' },
      { name: 'OpenAI API', verified: true },
      { name: 'NumPy' },
      { name: 'Pandas' },
      { name: 'Matplotlib' },
      { name: 'Jupyter Notebook' },
      { name: 'Google Colab' },
    ],
  },
  {
    id: 'data',
    title: 'Databases & Vector Stores',
    icon: 'database',
    items: [
      { name: 'MySQL', verified: true },
      { name: 'PostgreSQL', verified: true },
      { name: 'Qdrant' },
      { name: 'Pinecone' },
      { name: 'Weaviate' },
      { name: 'ChromaDB' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    icon: 'tool',
    items: [
      { name: 'Git', verified: true },
      { name: 'GitHub', verified: true },
      { name: 'Docker', verified: true },
      { name: 'Postman' },
      { name: 'VS Code' },
    ],
  },
]

export const EXPERIENCE = [
  {
    role: 'AI & Machine Learning Intern',
    company: '9D Technologies',
    location: 'Lahore, Pakistan',
    period: 'Oct 2026 – Nov 2026',
    dates: 'October 13 – November 16, 2026',
    type: 'Internship',
    summary: 'Joined through the company’s standard onboarding and moved into Android development work on the engineering team.',
    points: [
      'Moved from the initial onboarding track into Android application development alongside the engineering team.',
      'Debugged application issues by tracing behaviour through the app and the APIs it integrates with.',
      'Used AI-assisted development workflows to explore unfamiliar code, investigate bugs and prototype changes faster.',
      'Collaborated with engineers on day-to-day feature work and fixes in a professional delivery process.',
    ],
    tags: ['Android', 'API Integration', 'Debugging', 'AI-assisted Development'],
  },
  {
    role: 'Full-Stack Web Developer & AI Intern',
    company: 'Black Wolf',
    location: 'Remote',
    period: 'May 2026 – Jul 2026',
    type: 'Internship',
    summary: 'Backend-focused full-stack work: Python services, REST APIs and data processing for automated workflows.',
    points: [
      'Developed Python backend services and RESTful APIs, and integrated them with the applications that consume them.',
      'Processed and transformed data with SQL and Python for application features and reporting.',
      'Implemented backend validation and debugged API and data issues across the stack.',
      'Built automated workflows that connect application components and external services.',
    ],
    tags: ['Python', 'REST APIs', 'SQL', 'Data Processing', 'Automation'],
  },
  {
    role: 'Web Developer',
    company: 'remotebirdy.com',
    href: 'https://remotebirdy.com/',
    location: 'Remote',
    period: 'Project-based',
    type: 'Freelance',
    summary: 'Project-based full-stack development.',
    points: [
      'Developed full-stack features, integrated APIs and wrote technical documentation.',
    ],
    tags: ['React', 'Flask', 'REST APIs'],
  },
]

// status.tone: live | complete | progress
export const AI_PROJECTS = [
  {
    id: 'genspark',
    featured: true,
    title: 'GenSpark Builds',
    tagline: 'Full-stack, AI-powered PC customization & e-commerce platform',
    status: { label: 'Live demo · Final Year Project', tone: 'live' },
    image: '/previews/genspark.webp',
    imageAlt: 'GenSpark Builds home page: “Build Your Perfect PC, Powered by AI Compatibility Checks”',
    summary:
      'A multi-role PC building and e-commerce platform. Customers configure builds with automatic compatibility checks, identify parts from a photo with a custom-trained YOLOv8 model, and order from approved vendors with Stripe or cash on delivery.',
    featuresLabel: 'Key features',
    features: [
      'Custom YOLOv8 detector trained on a labelled dataset (mouse, keyboard, monitor, RAM) and served behind a Flask detection API',
      'Deterministic hardware-scoring engine: socket matching, PSU tiering and bottleneck ratio checks to rank compatible builds',
      'LLM build assistant (OpenAI) for natural-language part recommendations',
      'JWT authentication with role-based access for customers, vendors and admins',
      'Product catalog, vendor dashboard and vendor management',
      'Cart, checkout, order processing and order-status tracking',
      'Stripe payment intents plus cash-on-delivery',
      'Flask REST API (30+ routes) over a MySQL database',
    ],
    architecture: [
      { label: 'React + Vite SPA', detail: 'Customer portal, configurator, AI chatbot' },
      { label: 'Flask REST API', detail: 'Auth/RBAC, orders, payments, scoring engine' },
      { label: 'YOLOv8 service', detail: 'Image-based component detection' },
      { label: 'MySQL', detail: 'Users, vendors, components, orders, payments' },
    ],
    stack: ['Python', 'Flask', 'React', 'Vite', 'MySQL', 'YOLOv8', 'OpenAI API', 'Stripe', 'JWT'],
    github: 'https://github.com/Sunainayaseen/GenSpark',
    live: 'https://genspark-frontend.vercel.app/',
  },
  {
    id: 'text-to-sql',
    title: 'Autonomous Text-to-SQL & BI Platform',
    tagline: 'Natural-language analytics over relational data',
    status: { label: 'In progress · source not yet public', tone: 'progress' },
    summary:
      'A natural-language analytics platform that turns business questions into validated, read-only SQL, runs them safely and returns the results for analysis.',
    featuresLabel: 'Scope',
    features: [
      'Natural-language-to-SQL generation',
      'LangGraph workflow orchestration (generate → validate → execute → repair)',
      'Database schema indexing with Pinecone vector search for relevant tables and columns',
      'Read-only SQL validation with self-correction on failed queries',
      'Business-intelligence style data retrieval',
    ],
    architecture: [
      { label: 'React client', detail: 'Question input and result tables' },
      { label: 'LangGraph agent', detail: 'Plan, generate, validate, self-correct' },
      { label: 'Pinecone', detail: 'Schema embeddings for table retrieval' },
      { label: 'PostgreSQL', detail: 'Read-only analytical queries' },
    ],
    stack: ['Python', 'LangGraph', 'PostgreSQL', 'Pinecone', 'React', 'REST APIs'],
  },
  {
    id: 'hybrid-rag',
    title: 'Enterprise Hybrid-RAG Knowledge Engine',
    tagline: 'Source-grounded answers over private documents',
    status: { label: 'In progress · source not yet public', tone: 'progress' },
    summary:
      'A document retrieval and question-answering system that combines dense vector search with BM25 keyword retrieval, then re-ranks results to produce answers grounded in cited sources.',
    featuresLabel: 'Scope',
    features: [
      'Hybrid search: dense vector retrieval + BM25',
      'Semantic document chunking',
      'Metadata filtering',
      'Retrieval followed by re-ranking',
      'Source-grounded responses with citations',
      'Docker-based deployment',
    ],
    architecture: [
      { label: 'Ingestion', detail: 'Semantic chunking + metadata' },
      { label: 'Qdrant + BM25', detail: 'Dense and keyword retrieval' },
      { label: 'Re-ranker', detail: 'Merges and orders candidates' },
      { label: 'FastAPI + LangChain', detail: 'Grounded answer generation' },
    ],
    stack: ['Python', 'FastAPI', 'LangChain', 'Qdrant', 'Docker'],
  },
  {
    id: 'support-automation',
    title: 'Stateful AI Support & Workflow Automation',
    tagline: 'RAG-powered support backend with tool calling',
    status: { label: 'In progress · source not yet public', tone: 'progress' },
    summary:
      'An AI customer-support and workflow-automation backend that answers from a knowledge base, calls business APIs as tools, and keeps conversation state between turns.',
    featuresLabel: 'Scope',
    features: [
      'RAG-based support workflows',
      'REST API tool calling (e.g. order-status lookup)',
      'Automated ticket creation',
      'Redis semantic caching',
      'Persistent conversation context',
      'Input/output validation guardrails',
    ],
    architecture: [
      { label: 'Flask API', detail: 'Chat endpoint + guardrails' },
      { label: 'Weaviate', detail: 'Knowledge-base retrieval' },
      { label: 'Tools', detail: 'Order lookup, ticket creation' },
      { label: 'Redis', detail: 'Semantic cache + session state' },
    ],
    stack: ['Python', 'Flask', 'Weaviate', 'Redis', 'REST APIs'],
  },
]

export const WEB_PROJECTS = [
  {
    id: 'elite-escape',
    title: 'Elite Escape Tourism',
    tagline: 'Full-stack travel & visa consultancy platform',
    status: { label: 'Live in production', tone: 'live' },
    image: '/previews/elite-escape.webp',
    imageAlt: 'Elite Escape Tourism home page: “Visas handled. Journeys begin.”',
    summary:
      'A production travel and visa platform for an agency operating in Dubai and Lahore: destinations, visa services, holiday packages and customer enquiry management, with an admin dashboard so the agency edits content without a redeploy.',
    featuresLabel: 'Key features',
    features: [
      'Public site for holiday packages, visa destinations, attractions and a blog',
      'Admin dashboard for packages, categories, visa destinations and site settings',
      'Unified enquiry inbox for contact, package and visa requests, plus newsletter sign-up',
      'Pages revalidate from the API every minute and fall back to bundled content if the API is down',
      'Hardened admin: HttpOnly session cookies, CSRF tokens, origin checks and rate limiting',
      'FastAPI + SQLAlchemy + Alembic migrations on PostgreSQL, with a pytest suite',
      'Dockerised production on a VPS behind Caddy with automatic HTTPS',
    ],
    architecture: [
      { label: 'Next.js (App Router)', detail: 'Public site + admin UI' },
      { label: 'FastAPI', detail: 'Public & admin routers, auth, rate limits' },
      { label: 'PostgreSQL', detail: 'SQLAlchemy 2 + Alembic' },
      { label: 'Docker + Caddy', detail: 'VPS deployment, auto-HTTPS' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Python', 'FastAPI', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/Sunainayaseen/elite-escape',
    live: 'https://eliteescapetourism.com/',
  },
  {
    id: 'hydrolife',
    title: 'HydroLife Pure Water',
    tagline: 'Commercial web application for a water delivery business',
    status: { label: 'Live in production', tone: 'live' },
    image: '/previews/hydrolife.webp',
    imageAlt: 'HydroLife Water home page: “Taste the Difference in Every Sip.”',
    summary:
      'A responsive business site for a mineral-water company serving Islamabad and Rawalpindi. It covers the product catalog, purification and certification information, distributors, and customer ordering.',
    featuresLabel: 'Key features',
    features: [
      'Product catalog and purification-process content',
      'Certification, trusted-clients and distributor pages',
      'WhatsApp-based ordering and enquiry workflow',
      'SEO metadata and social previews for local search',
      'Responsive single-page app built with Vite and deployed to production hosting',
    ],
    architecture: [
      { label: 'React SPA', detail: 'Client-side routing, responsive UI' },
      { label: 'Vite build', detail: 'Hashed, optimised static assets' },
      { label: 'Production hosting', detail: 'HTTPS on the client’s domain' },
    ],
    stack: ['React', 'Vite', 'JavaScript'],
    live: 'https://www.hydrolifepurewater.com.pk/',
  },
  {
    id: 'portfolio',
    title: 'This Portfolio',
    tagline: 'React portfolio with a serverless contact pipeline',
    status: { label: 'Live · open source', tone: 'live' },
    summary:
      'The site you’re on. It’s a React + Vite single-page app whose contact form posts to a Vercel serverless function, falls back to FormSubmit if needed, and has a Flask backend for local development.',
    featuresLabel: 'Key features',
    features: [
      'Client and server-side validation, honeypot spam protection',
      'Vercel serverless function (Node + Nodemailer) with a FormSubmit fallback',
      'Flask backend with rate limiting and MySQL/JSON storage for local development',
      'Accessible, responsive UI with reduced-motion support',
    ],
    architecture: [
      { label: 'React + Vite', detail: 'Static SPA on Vercel' },
      { label: '/api/contact', detail: 'Serverless email delivery' },
      { label: 'FormSubmit', detail: 'Fallback delivery path' },
    ],
    stack: ['React', 'Vite', 'Node.js', 'Flask', 'Vercel'],
    github: 'https://github.com/Sunainayaseen/portfolio-fullstack',
    live: SITE_URL,
  },
]

export const GITHUB_REPOS = [
  { name: 'GenSpark', desc: 'AI-powered PC customization platform: Flask, React, MySQL, YOLOv8.', language: 'Python' },
  { name: 'elite-escape', desc: 'Travel & visa platform: Next.js, FastAPI, PostgreSQL, Docker.', language: 'TypeScript' },
  { name: 'portfolio-fullstack', desc: 'This portfolio: React, Vite, serverless contact API.', language: 'JavaScript' },
]

export const CERTIFICATIONS = [
  {
    name: 'Full-Stack Web Development: One-Year Certification Program',
    issuer: 'Ideoversity',
    detail: 'Lahore, Pakistan · React & Node.js',
  },
  {
    name: 'Building AI Agents & LLM Applications',
    issuer: 'Udemy',
    detail: 'Python · LangChain',
  },
  {
    name: 'Prompt Engineering & Generative AI',
    issuer: 'Online specialization',
  },
  {
    name: 'Full Stack Software Development & Blockchain Technology',
    issuer: 'ZAI Systems (SMC-Pvt) Ltd',
    detail: 'Seminar · Lahore',
  },
]

export const EDUCATION = [
  {
    degree: 'Bachelor of Science in Computer Science',
    school: 'University of Education, Lahore',
    period: '2022 – 2026',
    detail: 'Specialization: Full-Stack Web Development and Artificial Intelligence',
    highlight: 'Final Year Project: GenSpark Builds, an AI-powered PC customization platform',
  },
]
