// All the words on the site live here. Edit this file to update the portfolio.

export const links = {
  email: "kudaleaditya079@gmail.com",
  github: "https://github.com/AdityaKudale05",
  linkedin: "https://www.linkedin.com/in/aditya-kudale-990ab0281/",
  resume: "./Aditya-Kudale-Resume.pdf",
};

// The four problems in the interactive diagram, in pin order.
export const findings = [
  {
    title: "Exposed key",
    problem:
      "The browser calls the model directly, so anyone can open dev tools and copy the key.",
    action: "Move calls to the server",
    fixed:
      "The key now stays on the server. The browser talks only to the API, which calls the model through LiteLLM.",
  },
  {
    title: "Failed bursts",
    problem:
      "The model has a small token quota. Send 12 calls at once and it answers with HTTP 429 errors.",
    action: "Add retries",
    fixed:
      "Calls now wait as long as the model asks, then try again. A burst takes a little longer, but every call gets its turn.",
  },
  {
    title: "Self-approval",
    problem: "The person who submits a design can also be the one who signs it off.",
    action: "Separate the roles",
    fixed:
      "Author and reviewer are now different people. Separation of duties means nobody can approve their own design.",
  },
  {
    title: "Unchecked AI",
    problem: "Whatever the model suggests is saved to the design, right or wrong.",
    action: "Ask a person first",
    fixed:
      "Suggestions now wait for a person. The AI chooses from allowed values, and someone accepts each suggestion before it is saved.",
  },
];

// `core` skills are shown in bold.
export const skills = [
  { area: "Languages", core: ["Python", "TypeScript"], more: ["JavaScript", "Java", "SQL", "PowerShell"] },
  {
    area: "Generative AI",
    core: ["Azure OpenAI", "LangGraph", "LiteLLM"],
    more: ["structured JSON output", "rate-limit handling", "human-in-the-loop review"],
  },
  {
    area: "Security",
    core: ["Threat modelling (STRIDE, DREAD, PASTA)", "OWASP ASVS"],
    more: [
      "OWASP Top 10 for LLM and agentic AI",
      "MITRE ATT&CK and ATLAS",
      "NIST SP 800-53",
      "NIST AI RMF",
      "CIS Benchmarks",
      "RBAC",
    ],
  },
  {
    area: "Frontend",
    core: ["React 19", "Tailwind CSS"],
    more: ["Vite", "shadcn/ui", "React Flow", "TanStack Query", "Zod"],
  },
  {
    area: "Backend and data",
    core: ["FastAPI", "PostgreSQL 17", "Spring Boot"],
    more: ["SQLAlchemy 2", "Alembic", "Pydantic", "REST APIs", "JWT authentication", "SQLite"],
  },
  {
    area: "Deployment",
    core: ["Docker", "Jenkins CI/CD", "IIS"],
    more: ["Windows VMs", "offline packaging", "Git", "GitHub"],
  },
  {
    area: "Testing",
    core: ["Python unittest", "JUnit"],
    more: ["node:test", "FastAPI TestClient", "headless Chrome", "parity and fuzz testing"],
  },
  { area: "AI coding tools", core: [], more: ["Claude Code", "GitHub Copilot"] },
];

export const certifications = [
  ["Certified Partner Specialist, Gemini Enterprise Agent Development", "Google Cloud", "June 2026"],
  ["Certified Associate, Cyber Security Fundamentals", "Infosys", "October 2026"],
  ["Certified Associate, Identity Access Management Fundamentals", "Infosys", "October 2026"],
  [
    "Skill badges: Build with Gemini, Deploy an Agent with ADK, Evaluate and Improve ADK Agents",
    "Google Cloud",
    "June to September 2026",
  ],
];
