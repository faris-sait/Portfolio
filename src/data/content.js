export const personalInfo = {
  name: "Mohammed Faris Sait",
  initials: "MFS",
  roles: [
    "Software Developer",
    "Full Stack Developer",
    "Backend Developer",
  ],
  email: "farissait@gmail.com",
  phone: "+91-8884442282",
  github: "https://github.com/farissait",
  linkedin: "https://linkedin.com/in/farissait",
  bio: `Software Engineer with hands-on experience in building scalable Microservices, RESTful APIs, and full-stack applications using React.js and Node.js. Proficient in Cloud-native Deployment with Docker. Experienced in System Design, Databases (PostgreSQL, MongoDB), and CI/CD pipelines. Delivered production-grade solutions in Agile environments. Experience in Generative AI and intelligent systems, with hands-on expertise in prompt engineering, OpenAI/Gemini SDKs, and building AI-powered assistants and automation tools.`,
};

export const navLinks = [
  { number: "01", label: "About", href: "#about" },
  { number: "02", label: "Projects", href: "#projects" },
  { number: "03", label: "Skills", href: "#skills" },
  { number: "04", label: "Experience", href: "#experience" },
  { number: "05", label: "Contact", href: "#contact" },
];

export const projects = [
  {
    title: "Vaulter",
    subtitle: "Secure API Key Manager",
    tech: ["JavaScript", "Clerk", "PostgreSQL", "Redis"],
    description:
      "Built and published vaulter-cli on npm, a terminal-based CLI tool using Commander.js and Inquirer for managing API keys. Engineered AES-256 server-side encryption ensuring zero plaintext key storage. Developed a companion Next.js web dashboard with Clerk OAuth, tag-based filtering, and usage tracking.",
    github: "https://github.com/faris-sait/Vaulter",
    demo: "https://vaulter-nine.vercel.app/",
    image: "/vaulter.png",
  },
  {
    title: "Twist",
    subtitle: "Social Media Platform",
    tech: ["React.js", "Tailwind", "PostgreSQL", "Redis"],
    description:
      "Built a production-ready social media platform with Next.js 14, featuring JWT-based user authentication, post creation, real-time feeds, and profile management with verified badges. Configured CI/CD pipeline with GitHub Actions and deployed to Vercel.",
    github: "https://github.com/faris-sait/Twist123",
    demo: "https://twist123.vercel.app/",
    image: "/twist.png",
  },
  {
    title: "Clueso Clone",
    subtitle: "AI Product Demo Platform",
    tech: ["Next.js", "Node.js", "FastAPI", "Socket.IO"],
    description:
      "Engineered a distributed microservices architecture with a Chrome Extension for screen/audio/DOM capture, a Node.js backend for real-time WebSocket streaming, and a FastAPI AI microservice. Integrated Deepgram Nova 2 for transcription and Google Gemini 2.5 Flash with RAG for AI script generation.",
    github: "https://github.com/faris-sait/Clueso",
    image: "/clueso.png",
  },
  {
    title: "YouTube Gesture Controller",
    subtitle: "Hands-Free Video Control",
    tech: ["Python", "OpenCV", "MediaPipe"],
    description:
      "Built a Python application that enables hands-free control of YouTube videos through webcam-based hand gesture recognition. Leverages computer vision and hand tracking to interpret hand movements and translate them into playback controls including play/pause, volume adjustment, and video navigation.",
    github: "https://github.com/faris-sait/YouTube-Gesture-Controller",
    image: "/gesture.png",
  },
  {
    title: "ClauseGuard",
    subtitle: "Legal Document Risk Analyzer",
    tech: ["React", "FastAPI", "MongoDB", "OpenAI"],
    description:
      "Built a web app that analyzes legal documents (Terms & Conditions, Privacy Policies, EULAs) to identify risks and provide plain-language summaries. Features a 0-100 risk scoring system detecting seven risk categories including data sharing, arbitration clauses, and auto-renewal terms. Powered by GPT-4o with BeautifulSoup4 for web scraping.",
    github: "https://github.com/faris-sait/ClauseGuard",
    demo: "https://clause-guard24.vercel.app/",
    image: "/clauseguard.png",
  },
];

export const skills = {
  Frontend: [
    { name: "HTML", icon: "html" },
    { name: "CSS", icon: "css" },
    { name: "React.js", icon: "react" },
    { name: "Tailwind CSS", icon: "tailwind" },
    { name: "Bootstrap", icon: "bootstrap" },
  ],
  Backend: [
    { name: "Node.js", icon: "node" },
    { name: "Express.js", icon: "express" },
    { name: "FastAPI", icon: "fastapi" },
    { name: "Django", icon: "django" },
    { name: "REST APIs", icon: "api" },
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "MongoDB", icon: "mongodb" },
  ],
  Languages: [
    { name: "JavaScript", icon: "javascript" },
    { name: "Java", icon: "java" },
    { name: "Python", icon: "python" },
    { name: "C", icon: "c" },
  ],
  Tools: [
    { name: "Git", icon: "git" },
    { name: "GitHub", icon: "github" },
    { name: "VS Code", icon: "vscode" },
    { name: "Postman", icon: "postman" },
    { name: "Docker", icon: "docker" },
    { name: "AWS", icon: "aws" },
  ],
};

export const experience = [
  {
    role: "Python/AIML Developer Intern",
    company: "Everything About AI",
    location: "Remote",
    period: "December 2025 - Present",
    bullets: [
      "Integrated lip-sync libraries by wiring APIs and managing input pipelines with Cloudflare R2 object storage",
      "Deployed and maintained a production-grade AI video creation platform, integrating and orchestrating 100+ models at scale",
      "Built an AI chatbot using xAI APIs, enabling real-time information retrieval through X Search and web search",
    ],
    skills: [
      "Python",
      "AI/ML",
      "Cloudflare R2",
      "xAI APIs",
      "LLMs",
    ],
  },
  {
    role: "Backend Applications Development Intern",
    company: "AmberFlux EdgeAI Pvt Ltd",
    location: "Bengaluru",
    period: "July 2025 - September 2025",
    bullets: [
      "Developed and maintained backend applications and RESTful APIs for system integration and functionality",
      "Wrote test scripts and performed thorough API testing for standard flows and exception handling",
      "Assisted in deploying, monitoring, and managing backend services on Azure and AWS cloud platforms",
      "Collaborated in an Agile Scrum environment using GitHub for sprint planning, daily stand-ups, and CI/CD workflows with GitHub Actions",
    ],
    skills: [
      "Node.js",
      "REST APIs",
      "AWS",
      "Azure",
      "GitHub Actions",
      "Agile",
    ],
  },
];

export const education = {
  degree: "B.E. - Computer Science and Engineering",
  school: "HKBK College of Engineering, Bangalore",
  cgpa: "8.00",
  period: "2022 - 2026",
};
