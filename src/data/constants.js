export const Bio = {
  name: "Kishan DR",
  roles: [
    "Software Engineer",
    "Full-Stack Engineer",
  ],
  description:
    "I build software that keeps sensitive data safe. As an SDE-2 at Matters.AI, I take features from first sketch to production, across interface, API and data.",
  email: "kishandr155@gmail.com",
  github: "https://github.com/kishandr15",
  resume:
    "https://docs.google.com/document/d/1NQhcKll_jsAOcaMKNOmBarKkaOII47hVcO1HpfKXFXc/edit?tab=t.0",
  linkedin: "https://www.linkedin.com/in/kishandr/",
};

export const skills = [
  {
    title: "Frontend",
    skills: [
      { name: "React", image: "/skills/react.svg" },
      { name: "TypeScript", image: "/skills/typescript.svg" },
      { name: "JavaScript", image: "/skills/javascript.svg" },
      { name: "Ant Design", image: "/skills/antdesign.svg" },
      { name: "TanStack Query", image: "/skills/tanstack-query.svg" },
      { name: "Tailwind CSS", image: "/skills/tailwindcss.svg" },
      { name: "Vite", image: "/skills/vite.svg" },
      { name: "Component Libraries", image: "/skills/component-libraries.svg", darkInvert: true },
      { name: "Data Visualization", image: "/skills/data-visualization.svg", darkInvert: true },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Python", image: "/skills/python.svg" },
      { name: "Java", image: "/skills/java.svg" },
      { name: "Spring Boot", image: "/skills/spring-boot.svg" },
      { name: "PostgreSQL", image: "/skills/postgresql.svg" },
      { name: "MongoDB", image: "/skills/mongodb.svg" },
      { name: "MySQL", image: "/skills/mysql.svg", darkInvert: true },
      { name: "REST API Design", image: "/skills/rest-apis.svg", darkInvert: true },
      { name: "Data Migrations", image: "/skills/data-migrations.svg", darkInvert: true },
      { name: "RBAC & API Key Auth", image: "/skills/rbac.svg", darkInvert: true },
      { name: "Rate Limiting & Idempotency", image: "/skills/rate-limiting.svg", darkInvert: true },
    ],
  },
  {
    title: "AI & Real-time",
    skills: [
      { name: "LLM Agent Workflows", image: "/skills/ai-agents.svg", darkInvert: true },
      { name: "Streaming Chat UIs", image: "/skills/streaming-chat.svg", darkInvert: true },
      { name: "AG-UI Protocol", image: "/skills/ag-ui.png", darkInvert: true },
      { name: "Server-Sent Events (SSE)", image: "/skills/sse.svg", darkInvert: true },
      { name: "Agentic Coding (Claude Code)", image: "/skills/claude-code.svg" },
    ],
  },
  {
    title: "Tooling",
    skills: [
      { name: "Git & GitHub", image: "/skills/git.svg" },
      { name: "Docker", image: "/skills/docker.svg" },
      { name: "Sentry", image: "/skills/sentry.svg", darkInvert: true },
      { name: "PostHog", image: "/skills/posthog.svg" },
      { name: "System Design", image: "/skills/system-design.svg", darkInvert: true },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: "/matters.png",
    role: "SDE-2",
    company: "Matters.AI",
    date: "Aug 2025 - Present",
    roles: [
      { title: "SDE-2", date: "Oct 2026 - Present" },
      { title: "SDE-1", date: "Aug 2025 - Nov 2026" },
    ],
    desc: "I take features from idea to production on Matters.AI's data security platform (DSPM, DLP, DDR): the interface security teams use, the APIs behind it, and the data model underneath.",
    skills: [
      "React",
      "TypeScript",
      "Ant Design",
      "TanStack Query",
      "Python",
      "PostgreSQL",
      "MongoDB",
      "SSE",
      "AI Agents",
      "Design Systems",
      "RBAC",
    ],
    impact: [
      "Shipped 30+ integration onboarding flows across cloud, SaaS, database and endpoint sources",
      "Built the Sam Copilot UI: reusable agent components and live event streaming (SSE)",
      "Built the unified Datastores inventory, with scan management, for Cloud, SaaS, Endpoint and On-Prem",
      "Delivered DSR intake end to end across 4 services, now live in production for an enterprise customer",
      "Made the console more secure: RBAC, fixes from a security audit (VAPT)",
    ],
  },
  {
    id: 1,
    img: "/cyber-realm-labs.png",
    role: "Software Developer",
    company: "Cyber Realm Labs",
    date: "June 2024 - July 2025",
    desc: "Developing a anti-money laundering (AML) software solution with prevention , compliance, automation, and analytics capabilities.",
    skills: [
      "Java",
      "Spring Boot",
      "Angular",
      "MySQL",
      "HTML/CSS",
      "TypeScript",
      "REST API",
      "Python",
      "Machine Learning",
      "AML",
    ],
    impact: [
      'Developed AML platform processing 10,000+ transactions daily',
      'Reduced false positives by 15% using ML-based anomaly detection',
      'Built microservices architecture handling 99.9% uptime',
      'Optimized database queries improving response time by 50%',
    ],
  },
];

export const education = [
  {
    id: 0,
    img: "/ait-chikmagalur.jpg",
    school: "Adichunchanagiri Institute of Technology, Chikmagalur",
    date: "July 2020 - May 2024",
    grade: "8.0 CGPA",
    degree: "Bachelor of Engineering, Information Science and Engineering",
  },
  {
    id: 1,
    img: "/jnanasagara-pu.jpg",
    school: "Jnanasagara PU College, Channarayapatna",
    date: "June 2018 - Apr 2020",
    grade: "83.3%",
    degree: "Karnataka State Board(XII)",
  },
  {
    id: 2,
    img: "/jnanasagara-school.jpg",
    school: "Jnanasagara International Public School, Channarayapatna",
    date: "June 2017 - Apr 2018",
    grade: "7.8 CGPA",
    degree: "CBSE(X)",
  },
];

export const projects = [
  {
    id: 0,
    title: "AI-Native Data Security Platform",
    org: "Built at Matters.AI",
    date: "Aug 2025 - Present",
    description:
      "Building the console security teams use to protect sensitive data across cloud, SaaS, databases and endpoints (DSPM, DLP, DDR). I work across the product, from the React interface to the Python APIs and the Postgres data model: 30+ data source onboarding flows, a unified datastore inventory with scan management, an AI copilot interface with live event streaming, privacy request (DSR) workflows, and role-based access control.",
    image: "/matters-platform.webp",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Ant Design", "TanStack Query", "Python", "PostgreSQL", "SSE", "AI Agents"],
    category: "web app",
    webapp: "https://www.matters.ai/platform",
  },
  {
    id: 1,
    title: "WHEREABOUTS | Anti-Money Laundering Platform",
    org: "Built at Cyber Realm Labs",
    date: "June 2024 - July 2025",
    description:
      "Architected comprehensive Anti-Money Laundering platform with KYC, Customer-360, and Name Screening modules for banking compliance. Built internal alert systems and branch-level CTR/STR reports for suspicious behavior tracking. Developed responsive Angular front-end and Spring Boot REST APIs, delivering 99% uptime production-grade services. Designed and optimized Oracle/MS SQL stored procedures, increasing data retrieval efficiency.",
    image: "/aml.png",
    tags: ["Java", "Spring Boot", "Angular", "TypeScript", "REST APIs", "Oracle", "Microsoft SQL Server", "Microservices"],
    category: "web app",
    github: "#",
    webapp: "#",
  },
  {
    id: 2,
    title: "DILIGENCE | Anomaly Detection Platform",
    org: "Built at Cyber Realm Labs",
    date: "June 2024 - July 2025",
    description:
      "Implemented advanced anomaly detection platform using Isolation Forest model to detect anomalous transactions and mule accounts. Engineered interactive ML dashboards enabling behavioral analytics for risk assessment. Integrated machine learning for anomaly detection, reducing false positives by 15%. Contributed to IFRS 9 ECL calculation module including PD models, Z-scores, and transition matrices.",
    image: "/anomally.webp",
    tags: ["Python", "Scikit-learn", "Pandas", "Angular", "Oracle", "Java", "FastAPI", "Machine Learning"],
    category: "machine learning",
    github: "#",
    webapp: "#",
  },
  {
    id: 3,
    title: "Image Caption Generator for Visually Impaired",
    org: "College project",
    description:
      "Developing a model that generates captions for images to assist visually impaired individuals. Utilized cnn-lstm architecture to extract features from images and generate captions using the Flickr8k dataset. Implemented the model using TensorFlow and Keras, achieving an accuracy of 80% on the test dataset.",
    image:
      "/project3.webp",
    tags: ["Python", "CNN", "LSTM", "NLP", "TensorFlow", "OpenCV"],
    category: "machine learning",
    github: "#",
    webapp: "#",
    member: [
      {
        name: "Nisarga B D",
        img: "/teammate1.png",
        linkedin: "https://www.linkedin.com/in/nisarga-b-d/",
      },
      {
        name: "Nisarga B R",
        img: "/teammate2.png",
        linkedin: "https://www.linkedin.com/in/nisarga-b-r-963544228/",
      },
    ],
  },
  {
    id: 4,
    title: "Jarvis AI Assistant | Python",
    org: "College project",
    description:
      "Built a voice-controlled AI assistant in Hackathon 2.0 in collaboration with Cognito Club.",
    image: "/jarvis.webp",
    tags: ["Python", "numpy", "openai", "pyttsx3", "speech_recognition"],
    category: "machine learning",
    github: "https://github.com/kishandr15/JarvisAI-Python",
  },
];