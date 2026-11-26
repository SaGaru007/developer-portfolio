import type {
  Certificate,
  Education,
  Experience,
  PortfolioBio,
  Project,
  SkillCategory,
  SocialLink,
} from "@/types/portfolio";

export const bio: PortfolioBio = {
  name: "Sagar M H",
  title: "Full Stack Developer",
  roles: [
    "Software Engineer",
    "Full Stack Engineer",
    "Frontend Engineer",
    "Backend Engineer",
  ],
  tagline:
    "Building scalable systems and delightful UIs — from API to interface.",
  about:
    "Full Stack Developer with hands-on experience in React, Next.js, Spring Boot, and cloud-integrated solutions. Passionate about frontend design, microservices architecture, and clean code principles. Skilled in building responsive dashboards, REST APIs, and AI-powered applications.",
  location: "Hubli, Karnataka",
  email: "sagarhadapad200@gmail.com",
  phone: "9353240072",
  availableForWork: true,
};

export const coreTechnologies = [
  "Spring Boot & Microservices",
  "REST API Design",
  "AWS Cloud",
  "MySQL / JPA",
  "ActiveMQ",
  "Spring AI",
  "Java 17+",
  "React.js",
  "Postman",
  "AI-Assisted Development",
  "Claude Code",
  "GitHub Copilot Agent Coding",
];

export const projects: Project[] = [
  {
    id: "royal-travels",
    title: "Royal Travels — Booking & Fleet Operations Platform",
    description:
      "A full-stack booking and fleet-operations platform for a cab agency, replacing phone-and-WhatsApp dispatch. Guests book in under a minute and track their trip with a booking reference and phone number, with no account required. Admins work a paginated booking pipeline, manage the driver roster and fleet, assign a driver, and hand off a complete trip brief over WhatsApp. Drivers open a passwordless trip sheet to call the guest and mark the trip started or completed.",
    longDescription:
      "Turned a phone-call dispatch process into a structured platform. The Spring Boot API handles service-aware booking validation, duplicate protection, JWT role-based admin operations, manual-payment status tracking and per-IP rate limiting, backed by PostgreSQL on Supabase with trigram indexes and CHECK constraints. The Next.js frontend is statically pre-rendered and calls the API at runtime. The driver portal is deliberately passwordless: the booking reference plus the assigned driver's phone authorises the trip sheet, so a forwarded link reveals nothing. GitHub Actions runs the backend package and the frontend production build on every push.",
    tags: [
      "Java 21",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Docker",
    ],
    featured: true,
    githubUrl: "https://github.com/SaGaru007/royal-travels",
    liveUrl: "https://royal-travels-plum.vercel.app",
    imageUrl: "/projects/royal-travels.jpg",
    year: 2026,
    category: "Full Stack / Backend",
    isAcademic: false,
  },
  {
    id: "fintech-payment-integration",
    title: "Fintech Payment Integration System",
    description:
      "A comprehensive payment integration platform supporting multiple payment gateways, real-time transaction processing, and secure fund transfers. Implements UPI, NEFT, and card payment flows with robust error handling and transaction reconciliation.",
    longDescription:
      "Built a robust fintech platform integrating multiple payment gateways with real-time transaction tracking, reconciliation engines, and secure fund transfer workflows. Implemented UPI, NEFT, and card payment flows using Spring Boot and MySQL with comprehensive error handling.",
    tags: [
      "React",
      "Spring Boot",
      "Java",
      "MySQL",
      "REST APIs",
      "Payment Gateway",
    ],
    featured: true,
    githubUrl: "",
    liveUrl: "https://stripe-provider-service-19ir.onrender.com",
    year: 2025,
    category: "Backend / Full Stack",
    isAcademic: false,
  },
  {
    id: "food-ecommerce-platform",
    title: "Food E-Commerce Platform",
    description:
      "A complete online food ordering and delivery platform with product catalogs, cart management, checkout flows, and order tracking for a seamless customer experience.",
    longDescription:
      "Developed a food e-commerce application featuring restaurant listings, menu browsing, cart functionality, order placement, and delivery status updates. Built the application using a modern full-stack stack with secure APIs and responsive storefront pages.",
    tags: [
      "React",
      "Java",
      "Spring Boot",
      "MySQL",
      "REST APIs",
      "E-Commerce",
      "Swagger UI",
    ],
    featured: true,
    githubUrl: "",
    year: 2025,
    category: "Full Stack / E-Commerce",
    isAcademic: false,
  },
  {
    id: "medicinal-plant-detection",
    title:
      "Medicinal Plant Detection Using Image Processing and Machine Learning",
    description:
      "An academic project that identifies medicinal plant species from leaf photographs. Leaf images are cleaned and segmented with classical image processing, the feature data is prepared with NumPy and pandas, and a machine learning model predicts the species. A Flask application lets a user upload a photo and read the result, with an HTML, CSS and JavaScript front end.",
    longDescription:
      "Final-year project on automated medicinal plant identification. Leaf images are pre-processed and segmented, features are prepared with NumPy and pandas inside Jupyter Notebook, and a machine learning classifier is trained and evaluated on the prepared dataset. The trained model is served through a Flask API with a browser interface for uploading an image and viewing the predicted species.",
    tags: [
      "Python",
      "Machine Learning",
      "Image Processing",
      "Flask",
      "Jupyter Notebook",
      "NumPy",
      "pandas",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    featured: true,
    githubUrl: "",
    year: "2023 - 2025",
    category: "Machine Learning",
    isAcademic: true,
  },
];

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    icon: "🎨",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Claude Code",
      "GitHub Copilot Agent",
      "AI-Assisted Development",
    ],
  },
  {
    name: "Backend",
    icon: "☕",
    skills: [
      "Java",
      "Spring Boot",
      "Microservices",
      "REST APIs",
      "API Documentation",
      "Swagger UI",
      "Postman",
      "API Integration",
      "SpringAI",
    ],
  },
  {
    name: "Database & Storage",
    icon: "🗄️",
    skills: ["MySQL", "AWS RDS", "JPA/Hibernate", "SQL"],
  },
  {
    name: "Cloud & DevOps",
    icon: "☁️",
    skills: ["AWS EC2", "AWS RDS", "Elastic Beanstalk", "Git", "GitHub"],
  },
  {
    name: "Design & Tools",
    icon: "🛠️",
    skills: ["Excalidraw", "Eclipse", "Agile/Scrum", "VS Code"],
  },
];

export const experience: Experience[] = [
  {
    company: "Cepia Labs",
    role: "Full Stack Developer | Frontend Developer",
    period: "December 2025 – April 2026",
    description:
      "Built and designed frontend dashboard pages using React and Next.js. Created interactive UI components and design prototypes with Excalidraw. Contributed to full-stack features and dashboard architecture.",
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Excalidraw"],
  },
  {
    company: "HulkHire",
    role: "Java Developer Trainee",
    period: "Aug 2025 – Sep 2025",
    description:
      "Built a fintech project integrating Stripe Payments, Spring Boot, REST APIs, and MySQL. Worked with microservices, SpringAI, Postman, Swagger UI, API documentation, API integration, and Agile/Scrum workflows. Deployed services using AWS EC2, Elastic Beanstalk, and RDS.",
    tech: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "Postman",
      "Swagger UI",
      "API Documentation",
      "API Integration",
      "MySQL",
      "AWS EC2",
    ],
  },
];

export const education: Education[] = [
  {
    institution: "Alva's Institute of Engineering and Technology",
    degree: "Bachelor of Engineering in Computer Science",
    period: "2021 – 2025",
    gpa: "7.44 / 10",
  },
  {
    institution:
      "K.L.E. Society's P.C. Jabin Science College, Vidyanagar, Hubli",
    degree: "Science",
    period: "2019 – 2021",
    gpa: "67 / 100",
    scoreLabel: "Percentage",
  },
];

export const certificates: Certificate[] = [
  {
    id: "salesforce-admin",
    title: "Salesforce Administrator Virtual Internship",
    issuer: "SmartBridge / AICTE",
    date: "2024",
    fileUrl: "/files/certificates/salesforce-administrator.jpg",
    aliasTitles: ["Salesforce Administrator"],
  },
  {
    id: "java-wipro-fullstack",
    title: "Wipro TalentNext Java Full Stack Certification",
    issuer: "Wipro TalentNext",
    date: "2024",
    fileUrl: "/files/certificates/wipro-talentnext-java-fullstack.pdf",
    aliasTitles: ["Java Wipro Fullstack Certification"],
  },
  {
    id: "spring-boot-gcp",
    title: "Spring Boot Microservices Application with GCP Cloud",
    issuer: "Coursera",
    date: "2025",
    fileUrl: "/files/certificates/spring-boot-microservices-gcp.pdf",
  },
];

/**
 * The resume is committed to the repository rather than uploaded through the
 * admin panel. The API stores uploads on the service disk, which a free hosting
 * plan does not persist, so a static copy keeps the download working.
 */
export const resumeFile = "/files/Sagar-M-H-Resume.pdf";

export const socialLinks: SocialLink[] = [
  {
    platform: "github",
    url: "https://github.com/SaGaru007",
    label: "GitHub",
  },
  {
    platform: "linkedin",
    url: "https://www.linkedin.com/in/sagar-m-h-ba29322a6",
    label: "LinkedIn",
  },
  {
    platform: "email",
    url: `mailto:${bio.email}`,
    label: "Email",
  },
];
