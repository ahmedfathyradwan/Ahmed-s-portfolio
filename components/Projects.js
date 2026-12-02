import {
  SiNextdotjs,
  SiTypescript,
  SiNestjs,
  SiPostgresql,
  SiPrisma,
  SiReactquery,
  SiTailwindcss,
  SiReacthookform,
  SiZod,
  SiJsonwebtokens,
  SiJest,
  SiNodedotjs,
  SiMongodb,
  SiCss,
  SiReact,
} from "react-icons/si";
import { FaCode } from "react-icons/fa";
import Reveal from "./Reveal";
import styles from "./Projects.module.css";

const techIcons = {
  "Next.js": SiNextdotjs,
  "TypeScript": SiTypescript,
  "NestJS": SiNestjs,
  "PostgreSQL": SiPostgresql,
  "Prisma ORM": SiPrisma,
  "TanStack Query": SiReactquery,
  "Tailwind CSS": SiTailwindcss,
  "React Hook Form": SiReacthookform,
  "Zod": SiZod,
  "JWT Authentication": SiJsonwebtokens,
  "Jest & Supertest": SiJest,
  "Node.js": SiNodedotjs,
  "Mongo DB": SiMongodb,
  "Native CSS": SiCss,
  "React": SiReact,
};

export default function Projects() {
  const projects = [
  {
  title: "FATHI Factory – Manufacturing & Inventory Management System",
  desc: "A comprehensive manufacturing and inventory management platform designed to streamline tin can production operations, manage customer orders, track warehouse inventory, and monitor manufacturing workflows through a centralized dashboard.",
  features: [
    "Advanced Dashboard & Real-Time Order Monitoring",
    "Warehouse & Inventory Tracking",
    "Overdue Order Alerts & Notifications",
    "JWT Authentication & Role-Based Access Control"
  ],
  technologies: [
    "Next.js",
    "TypeScript",
    "NestJS",
    "PostgreSQL",
    "Prisma ORM",
    "TanStack Query",
    "Tailwind CSS",
    "React Hook Form",
    "Zod",
    "JWT Authentication",
    "Jest & Supertest"
  ],
img: "https://image.thum.io/get/width/1200/crop/800/https://fathy-factory.vercel.app/",
  github: "https://github.com/ahmedfathyradwan/FATHI-Factory",
  demo: "https://fathy-factory.vercel.app/",
},
    {
      title: "Task Management System",
      desc: "A comprehensive employee task management and performance tracking system featuring role-based access, hierarchical task organization, and automated productivity monitoring.",
      features: [
        "Role-Based Access Control",
        "Hierarchical Task Management",
        "Employee Performance Tracking",
      ],
        technologies: [
    "Next.js",
    "Node.js",
    "Mongo DB",
    "Native CSS",
  ],
      img: "https://image.thum.io/get/width/1200/crop/800/https://taskmanager-six-peach-17.vercel.app/",
      github: "https://github.com/ahmedfathyradwan/task-manager-frontend-2026",
      demo: "https://taskmanager-six-peach-17.vercel.app/",
    },
    {
      title: "Shatabha",
      desc: "A construction and interior finishing services marketplace connecting customers with professional service providers through an integrated platform with user management and provider reviews.",
      features: [
        "Service Provider Marketplace",
        "Rating & Review System",
        "Admin Dashboard & User Management",
      ],
              technologies: [
    "Next.js",
    "Node.js",
    "Mongo DB",
  ],
      img: "https://placehold.co/600x400/171717/FFF?text=ServiceBridge",
      github: "https://github.com/ahmedfathyradwan/shatabha",
      demo: "https://shatabha.vercel.app/home",
    },
    {
      title: "Real Estate Listing Platform",
      desc: "A responsive real estate marketing website designed to showcase property listings, provide dynamic search and filtering, and improve online visibility through SEO optimization.",
      features: [
        "Dynamic Property Filtering",
        "SEO Optimization",
        "Responsive Property Listings",
      ],
              technologies: [
    "Next.js",
    "Native CSS",
  ],
      img: "https://image.thum.io/get/width/1200/crop/800/https://alam-elrome.vercel.app/",
      github: "https://github.com/ahmedfathyradwan/alam-elrome",
      demo: "https://alam-elrome.vercel.app/",
    },
    {
      title: "Online Pizza Ordering System",
      desc: "A full-featured online pizza ordering platform for a real-world restaurant, enabling customers to explore menus, place orders, and complete secure online payments.",
      features: [
        "Interactive Digital Menu & Shopping Cart",
        "Online Payment Integration",
        "Order Tracking & Management",
      ],
              technologies: [
    "React",
    "Node.js",
    "Mongo DB",
    "Native CSS",
  ],
      img: "https://placehold.co/600x400/171717/FFF?text=Pizza+Menu",
      github: "https://github.com/ahmedfathyradwan/pizza-ecom",
      demo: "https://pizza-ecom-gamma.vercel.app",
    },
    {
      title: "Tin Can Order Management System",
      desc: "A manufacturing order management system designed for a real-world tin can factory, streamlining order processing, automating prioritization, and generating business performance reports.",
      features: [
        "Automated Order Prioritization",
        "Dynamic Business Analytics Dashboard",
        "Automated Reporting System",
      ],
              technologies: [
    "Next.js",
    "Node.js",
    "Mongo DB",
    "Native CSS",
  ],
      img: "https://placehold.co/600x400/171717/FFF?text=Orders+Manager",
      github: "https://github.com/ahmedfathyradwan/fathytincan",
      demo: "https://fathytincan.vercel.app/",
    },
  ];

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <h2 className="section-title">Selected Projects</h2>
        </Reveal>
        <div className={styles.projectsGrid}>
          {projects.map((p, i) => (
            <Reveal key={i} delay={i * 90}>
              <div className={styles.projectCard}>
                <div className={styles.projectImage}>
                  <div className={styles.iframeWrapper}>
                    <iframe
                      src={p.demo}
                      title={p.title}
                      className={styles.projectIframe}
                      loading="lazy"
                      frameBorder="0"
                    />
                    {/* Fallback/Placeholder while loading or if blocked */}
                    <img
                      src={p.img}
                      alt={p.title}
                      className={styles.iframePlaceholder}
                    />
                  </div>
                </div>
                <div className={styles.projectContent}>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className={styles.features}>
                    {p.features.map((f, idx) => (
                      <span key={idx} className={styles.feature}>
                        {f}
                      </span>
                    ))}
                  </div>
                  <div className={styles.technologies}>
                    {p.technologies.map((tech, idx) => {
                      const Icon = techIcons[tech] || FaCode;
                      return (
                        <span key={idx} className={styles.tech}>
                          <Icon className={styles.techIcon} />
                          {tech}
                        </span>
                      );
                    })}
                  </div>
                  <div className={styles.projectLinks}>
                    <a
                      href={p.github}
                      className={styles.projectLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                    <a
                      href={p.demo}
                      className={`${styles.projectLink} ${styles.projectLinkDemo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
