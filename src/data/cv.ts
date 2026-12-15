export const profile = {
  name: "Didier Bazayesu",
  role: "Full-Stack Developer & UI Designer",
  location: "Tumba, Kigali, Rwanda",
  phone: "+250 790 213 746",
  email: "didierbazayesu@gmail.com",
  github: "github.com/didier-bazayesu",
  summary:
    "Full-Stack Web Developer with hands-on experience building real-world web applications using React, Node.js, JavaScript, HTML/CSS,Nest Js,Java, Tailwind CSS, PHP/MySQL, PostgreSQL, and Git/GitHub. Strong UI and visual design skills with Figma, Adobe Creative Suite, and Canva. Experienced in developing practical, user-focused web solutions through real-world projects and competitive hackathons, combining software development with a strong eye for usability, interface design, and visual presentation.",
};

export const designTools = [
  "Figma",
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Adobe InDesign",
  "Microsoft Office",
  "Canva",
];

export const devSkills = [
  "React",
  "Node.js",
  "Java",
  "HTML5 / CSS3",
  "Tailwind CSS",
  "JavaScript",
  "PHP / MySQL",
  "PostgreSQL",
  "Git / GitHub",
  "VS Code",
];

export const softSkills = [
  "Creative Problem-Solving",
  "Teamwork & Collaboration",
  "Effective Communication",
  "Attention to Detail",
  "Time Management",
  "Fast Learner",
];

export const languages = [
  { name: "Kinyarwanda", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "French", level: "Basic" },
];

export const projects = [
  {
    title: "StyleHub — Full-Stack E-Commerce Marketplace",
    tech: [
      "React",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Stripe API",
      "Tailwind CSS",
    ],
    points: [
      "Built a multi-role e-commerce marketplace with Admin, Vendor, and Customer dashboards",
      "Integrated Stripe for payments and built a webhook-driven order/notification system",
      "Implemented vendor onboarding and admin controls for order cancellations and refunds",
    ],
    link: "github.com/didier-bazayesu/stylehub",
    demo: "https://stylehub-pu8q.vercel.app/",
  },
  {
    title: "Hackathon Challenge — Full-Stack Web App",
    tech: ["React", "Node.js", "PostgreSQL", "Tailwind CSS", "Stripe API"],
    points: [
      "Built a full-stack web app based on the Tabiya taxonomy to manage complex occupational data",
      "Designed complete UI wireframes and user flows in Figma before development",
      "Implemented a pixel-perfect responsive front-end and integrated the Stripe API for payments",
    ],
    link: "github.com/dosite-cyiza/Mapping-jobs-and-skills",
    demo: "https://mapping-jobs-and-skills.vercel.app/",
  },
];

export const allProjects = [
  {
    title: "StyleHub — Full-Stack E-Commerce Marketplace",
    type: "Full-Stack",
    tech: ["React", "NestJS", "Prisma", "PostgreSQL", "Stripe", "Tailwind CSS"],
    description:
      "A multi-role marketplace for customers, vendors, and administrators with payments, refunds, cancellations, and vendor management.",
    links: [
      { label: "Repository", url: "https://github.com/didier-bazayesu/stylehub" },
      { label: "Live demo", url: "https://stylehub-pu8q.vercel.app/" },
    ],
  },
  {
    title: "Tabiya Hackathon — Occupation Mapping Platform",
    type: "Full-Stack",
    tech: ["React", "Node.js", "PostgreSQL", "Stripe", "Tailwind CSS"],
    description:
      "A hackathon-built platform for exploring and managing occupational data, developed with responsive UI flows and payment integration.",
    links: [
      {
        label: "Repository",
        url: "https://github.com/dosite-cyiza/Mapping-jobs-and-skills",
      },
      { label: "Live demo", url: "https://mapping-jobs-and-skills.vercel.app/" },
    ],
  },
  {
    title: "Ikimina — Savings Group Management Platform",
    type: "Full-Stack",
    tech: [
      "React",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "JWT",
      "TanStack Query",
      "Zustand",
    ],
    description:
      "A digital savings-group platform for monthly obligations, payment proofs, member statements, role-based access, and automatic penalties.",
    links: [
      {
        label: "Repository",
        url: "https://github.com/didier-bazayesu/ikimina-platform-backend",
      },
      {
        label: "Frontend",
        url: "https://github.com/didier-bazayesu/ikimina-platform-backend/tree/main/ikimina-platform-frontend",
      },
      {
        label: "Backend",
        url: "https://github.com/didier-bazayesu/ikimina-platform-backend/tree/main/ikmn-backend",
      },
    ],
  },
  {
    title: "Car Sharing — Frontend",
    type: "Frontend",
    tech: ["Web Frontend"],
    description:
      "A frontend application for browsing and using a car-sharing platform.",
    links: [
      {
        label: "Repository",
        url: "https://github.com/didier-bazayesu/c9-rptumba-storm-car-sharing-frontend",
      },
    ],
  },
  {
    title: "Car Sharing — Backend",
    type: "Backend",
    tech: ["Backend API"],
    description:
      "A backend service supporting the car-sharing platform.",
    links: [
      {
        label: "Repository",
        url: "https://github.com/didier-bazayesu/c9-rptumba-storm-car-sharing-backend",
      },
    ],
  },
];

export const education = [
  {
    period: "2025 – 2027",
    title: "Advanced Diploma in Computer Science",
    place: "Tumba College · Kigali, Rwanda",
    note: "Ongoing",
  },
  {
    period: "2020 – 2023",
    title: "High School Diploma",
    place: "Appega Gahengeri TVET School",
  },
];

export const achievements = [
  "Rwanda Hackathon 2025 — contributed to a team project, delivering a full-stack web solution under competitive time pressure",
  "Capstone Project — demonstrated end-to-end full-stack development and UI design skills",
  "Multiple coding challenges and small hackathons, consistently delivering functional, well-designed products",
];
