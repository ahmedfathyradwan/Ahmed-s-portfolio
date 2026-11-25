import {
    SiNextdotjs,
    SiReact,
    SiJavascript,
    SiTypescript,
    SiGit,
    SiGithub,
    SiTailwindcss,
    SiHtml5,
    SiFigma,
    SiFramer,
    SiJest,
    SiDocker,
    SiVercel,
    SiNodedotjs,
    SiExpress,
    SiNestjs,
    SiPostgresql,
    SiMongodb,
    SiMysql,
    SiRedis,
    SiGraphql,
    SiPrisma,
    SiSocketdotio,
    SiJsonwebtokens,
    SiRabbitmq,
    SiNginx,
} from "react-icons/si";
import { FaLightbulb } from "react-icons/fa";
import Reveal from "./Reveal";
import styles from "./Skills.module.css";

const skills = [
    { name: "JavaScript", icon: SiJavascript },
    { name: "React", icon: SiReact },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "TypeScript", icon: SiTypescript },
    { name: "HTML5", icon: SiHtml5 },
    { name: "UI/UX", icon: SiFigma },
    { name: "Tailwind CSS", icon: SiTailwindcss },
    { name: "Animations", icon: SiFramer },
    { name: "Jest", icon: SiJest },
    { name: "Git", icon: SiGit },
    { name: "GitHub", icon: SiGithub },
    { name: "Node.js", icon: SiNodedotjs },
    { name: "Express.js", icon: SiExpress },
    { name: "NestJS", icon: SiNestjs },
    { name: "PostgreSQL", icon: SiPostgresql },
    { name: "MongoDB", icon: SiMongodb },
    { name: "MySQL", icon: SiMysql },
    { name: "Redis", icon: SiRedis },
    { name: "GraphQL", icon: SiGraphql },
    { name: "Prisma", icon: SiPrisma },
    { name: "Socket.IO", icon: SiSocketdotio },
    { name: "JWT & Auth", icon: SiJsonwebtokens },
    { name: "RabbitMQ", icon: SiRabbitmq },
    { name: "Nginx", icon: SiNginx },
    { name: "Docker", icon: SiDocker },
    { name: "Vercel", icon: SiVercel },
    { name: "Problem Solving", icon: FaLightbulb },
];

export default function Skills() {
    return (
        <section id="skills" className="section">
            <div className={`container ${styles.skillsContainer}`}>
                <Reveal>
                    <h2 className="section-title">Skills</h2>
                </Reveal>
                <div className={styles.skillsGrid}>
                    {skills.map((skill, i) => {
                        const Icon = skill.icon;
                        return (
                            <Reveal key={i} delay={i * 40}>
                                <div className={styles.skillCard}>
                                    <Icon className={styles.skillIcon} />
                                    <span className={styles.skillName}>{skill.name}</span>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
