import Reveal from "./Reveal";
import styles from "./Projects.module.css";

export default function Projects() {
    const projects = [
        {
            title: "Pizza Palace Menu",
            desc: "An interactive digital menu for a pizza restaurant. Browse categories, customize orders, and explore the full menu with a beautiful and responsive UI.",
            features: ["Online Visa Payment", "Admin Control Dashboard", "Interactive Digital Menu", "Integrated Shopping Cart"],
            img: "https://placehold.co/600x400/171717/FFF?text=Pizza+Menu",
            github: "https://github.com/ahmedfathyradwan/pizza-ecom",
            demo: "https://pizza-ecom-gamma.vercel.app",
        },
        {
            title: "ServiceBridge",
            desc: "A freelance-style service marketplace platform where clients post needs and providers offer their skills. Features listings, profiles, and a clean brokerage flow.",
            features: ["Admin Dashboard", "Multi-tier User System", "Dynamic User Profiles", "Secure Authentication"],
            img: "https://placehold.co/600x400/171717/FFF?text=ServiceBridge",
            github: "https://github.com/ahmedfathyradwan/shatabha",
            demo: "https://shatabha.vercel.app/home",
        },
        {
            title: "Task Manager",
            desc: "A comprehensive task management dashboard with full CRUD functionality, real-time status updates, and category organization for efficient productivity.",
            features: ["Multi-status Task Tracking", "Persistent Database Storage", "Real-time CRUD Workflow"],
            img: "https://placehold.co/600x400/171717/FFF?text=Task+Manager",
            github: "https://github.com/ahmedfathyradwan/task-manager-frontend",
            demo: "https://task-manager-frontend-three-xi.vercel.app/",
        },
        {
            title: "Orders Manager",
            desc: "Orders Manager",
            features: ["Multi-status Task Tracking", "Persistent Database Storage", "Real-time CRUD Workflow"],
            img: "https://placehold.co/600x400/171717/FFF?text=Orders+Manager",
            github: "https://github.com/ahmedfathyradwan/fathytincan",
            demo: "https://fathytincan.vercel.app/",
        }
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
                                        <img src={p.img} alt={p.title} className={styles.iframePlaceholder} />
                                    </div>
                                </div>
                                <div className={styles.projectContent}>
                                    <h3>{p.title}</h3>
                                    <p>{p.desc}</p>
                                    <div className={styles.features}>
                                        {p.features.map((f, idx) => (
                                            <span key={idx} className={styles.feature}>{f}</span>
                                        ))}
                                    </div>
                                    <div className={styles.projectLinks}>
                                        <a href={p.github} className={styles.projectLink} target="_blank" rel="noopener noreferrer">GitHub</a>
                                        <a href={p.demo} className={`${styles.projectLink} ${styles.projectLinkDemo}`} target="_blank" rel="noopener noreferrer">Live Demo</a>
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
