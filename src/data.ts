export const profile = {
  name: "Nathan Tchinda",
  role: "Fullstack Developer",
  email: "contact@nathantchinda.com",
  phone: "+237659497828",
  whatsapp: "https://wa.me/237659497828",
  location: "Cameroon · Working worldwide",
  availability: "Available for selected projects"
};

export const projects = [
  {
    number: "01",
    name: "Neftya",
    type: "Furniture design SaaS",
    description: "A digital workspace for turning furniture ideas into practical designs, 2D and 3D views, and production-ready plans.",
    tags: ["React", "3D", "AI", "SaaS"],
    url: "https://neftya.sekuu.com/",
    accent: "from-lime-300/20 via-emerald-400/5 to-transparent",
    symbol: "N"
  },
  {
    number: "02",
    name: "Sekuu",
    type: "Online learning platform",
    description: "A learning platform concept connecting students, instructors and administrators through structured digital learning experiences.",
    tags: ["React", "Laravel", "EdTech", "Payments"],
    url: "https://sekuu.com/",
    accent: "from-sky-300/20 via-blue-500/5 to-transparent",
    symbol: "S"
  },
  {
    number: "03",
    name: "Sekuu Events",
    type: "Event website platform",
    description: "A product for creating dedicated digital spaces where hosts can share event details and give guests a clear, memorable experience.",
    tags: ["React", "Cloudflare", "SaaS", "Events"],
    url: "https://events.sekuu.com/",
    accent: "from-violet-300/20 via-fuchsia-500/5 to-transparent",
    symbol: "E"
  }
];

export const services = [
  {
    number: "01",
    title: "Web development",
    description: "Modern, responsive websites and web applications designed around your business goals.",
    items: ["Business websites", "Web applications", "Frontend engineering"]
  },
  {
    number: "02",
    title: "SaaS & product development",
    description: "From a clear product idea to a reliable application your users can actually work with.",
    items: ["MVP development", "Dashboards & platforms", "API integrations"]
  },
  {
    number: "03",
    title: "Automation & integrations",
    description: "Connect your tools, remove repetitive tasks and make everyday operations smoother.",
    items: ["Workflow automation", "Third-party integrations", "Notifications & reporting"]
  },
  {
    number: "04",
    title: "Technical support",
    description: "Practical engineering support to improve, maintain and ship your existing product.",
    items: ["Bug fixing", "Performance improvements", "Deployment & maintenance"]
  }
];

export const skills = [
  { label: "Frontend", values: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { label: "Backend", values: ["Laravel", "NestJS", "Node.js", "REST APIs"] },
  { label: "Mobile", values: ["Flutter", "Dart", "Reat Native"] },
  { label: "Infrastructure", values: ["Cloudflare", "Docker", "PostgreSQL", "CI/CD"] }
];
