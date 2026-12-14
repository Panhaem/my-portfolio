// Central content for the portfolio — edit this file to update the site.

export const profile = {
  name: "Panha Em",
  role: "Full-Stack Web Developer",
  location: "Phnom Penh, Cambodia",
  email: "empanha4444@gmail.com",
  phones: ["+855 99 33 48 07", "+855 96 24 22 134"],
  cv: "/empanha.pdf",
  currentCompany: "Ministry of Labour and Vocational Training",
  careerStart: "2022-12-05", // first web developer role, used for "years of experience"
  summary:
    "I build modern, scalable and secure web applications with Laravel, Vue.js and React — from REST APIs and ERP back-ends to polished admin dashboards.",
  about: [
    "I'm a results-oriented web developer with a Bachelor's degree in Computer Science from the Royal University of Phnom Penh. I enjoy turning messy business workflows into clean, reliable software.",
    "Over the past few years I've maintained POS, ERP and HRM systems, designed RESTful APIs, and shipped client websites and admin panels for companies and a government ministry. I keep upgrading my skills and love working with teams that care about quality.",
  ],
  // Replace "#" with your real profile URLs; links left as "#" are hidden.
  socials: [
    { name: "GitHub", url: "#", icon: "github" },
    { name: "LinkedIn", url: "#", icon: "linkedin" },
    { name: "Facebook", url: "#", icon: "facebook" },
  ],
}

// Newest first
export const experience = [
  {
    company: "Ministry of Labour and Vocational Training",
    role: "Web Developer",
    period: "Mar 2026 – Present",
    current: true,
    image: "/mlvt.png",
    imageAlt: "MoLVT HRMS login screen",
    points: [
      "Develop and maintain the ministry's HRM systems.",
      "Build the HRMS back-end and admin panel with Laravel and Filament.",
      "Design and integrate RESTful APIs between internal services.",
      "Collaborate through Git and handle system deployment.",
    ],
    tags: ["Laravel", "Filament", "REST API", "MySQL", "Git"],
  },
  {
    company: "KG Software Technology Co., Ltd",
    role: "Web Developer",
    period: "Dec 2023 – Feb 2026",
    points: [
      "Handle client websites from requirements to deployment.",
      "Build front-ends with React, Vue 2 and Vue 3 on Laravel back-ends.",
      "Test projects and coordinate with the team through Git.",
    ],
    achievements: [
      "Developed and deployed a Vue.js Admin System for streamlined internal management.",
      "Created and maintained a Laravel web client application, improving user experience and back-end reliability.",
    ],
    tags: ["Vue 3", "React", "Laravel", "Git"],
  },
  {
    company: "Technology Solution Development (TSD) Co., Ltd",
    role: "Web Developer",
    period: "Dec 2022 – Dec 2023",
    image: "/camfood.png",
    imageAlt: "Camfood management and reporting system dashboard",
    points: [
      "Maintained and extended POS and ERP systems.",
      "Developed back-ends using Laravel and CodeIgniter.",
      "Built and integrated RESTful APIs for internal systems.",
      "Tested projects, reported defects and shipped new features.",
    ],
    achievements: [
      "TUNSAI Water System — product, staff, sales and payroll modules plus REST API.",
      "Camfood System — expense and import/export reports, improved product flow.",
    ],
    tags: ["Laravel", "CodeIgniter", "REST API", "MySQL"],
  },
  {
    company: "AMG KH",
    role: "IT Officer",
    period: "Nov 2021 – Oct 2022",
    points: [
      "Handled design tasks for the company.",
      "Controlled and maintained all office devices and IT equipment.",
    ],
    tags: ["IT Support", "Design", "Hardware"],
  },
  {
    company: "Brown Coffee & Bakery",
    role: "Barista",
    period: "Jan 2020 – Oct 2021",
    points: [
      "Prepared beverages and delivered friendly customer service.",
      "Managed cashier operations during busy shifts.",
    ],
    tags: ["Customer Service", "Teamwork"],
  },
]

export const skills = [
  {
    title: "Back-end",
    items: ["PHP", "Laravel", "CodeIgniter", "REST API", "OOP", "MVC"],
  },
  {
    title: "Front-end",
    items: ["Vue 2 / 3", "React.js", "JavaScript", "jQuery", "AJAX", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Database & Tools",
    items: ["MySQL", "MongoDB", "Git", "JSON", "C / C++"],
  },
  {
    title: "Soft Skills",
    items: ["Teamwork", "Communication", "Problem-solving", "Adaptability", "Open-minded", "Willing to learn"],
  },
]

export const projects = [
  {
    title: "TUNSAI Water System",
    description:
      "Business management platform with modules for products, staff, sales reports and payroll, exposed through a RESTful API.",
    tags: ["Laravel", "REST API", "MySQL"],
    company: "TSD",
    accent: "from-sky-500 to-cyan-400",
  },
  {
    title: "Camfood System",
    description:
      "Reporting for expenses and product import/export, plus a reworked product-flow and new features on an existing codebase.",
    tags: ["CodeIgniter", "MySQL", "jQuery"],
    company: "TSD",
    accent: "from-amber-500 to-orange-400",
  },
  {
    title: "Admin Management System",
    description:
      "Internal admin dashboard built with Vue.js to streamline day-to-day management for the company's teams.",
    tags: ["Vue.js", "Laravel", "REST API"],
    company: "KG Software",
    accent: "from-emerald-500 to-teal-400",
  },
  {
    title: "Web Client Application",
    description:
      "Customer-facing Laravel web application, maintained and improved for better user experience and back-end reliability.",
    tags: ["Laravel", "Vue.js", "MySQL"],
    company: "KG Software",
    accent: "from-violet-500 to-fuchsia-400",
  },
  {
    title: "HRM System",
    description:
      "Human resource management system for a government ministry — feature development, API integration and deployment.",
    tags: ["Laravel", "Filament", "REST API"],
    company: "MoLVT",
    accent: "from-blue-600 to-indigo-500",
  },
]

export const education = [
  {
    title: "Bachelor of Computer Science",
    place: "Royal University of Phnom Penh",
    period: "Graduated 2022",
  },
  {
    title: "Full-Stack Web Development (Laravel + React)",
    place: "New Information Technology (NIT)",
    period: "Training",
  },
  {
    title: "HTML, CSS, JavaScript, jQuery, Bootstrap & PHP",
    place: "Master IT",
    period: "Training",
  },
  {
    title: "C / C++ Programming",
    place: "ETEC Center",
    period: "Training",
  },
]

export const languages = [
  { name: "Khmer", level: "Native" },
  { name: "English", level: "Good" },
]
