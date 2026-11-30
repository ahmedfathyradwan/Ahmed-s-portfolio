import { FaDownload } from "react-icons/fa";
import Reveal from "./Reveal";
import styles from "./About.module.css";

export default function About() {
    return (
        <section id="about" className="section">
            <div className="container">
                <Reveal>
                    <h2 className="section-title">About Me</h2>
                </Reveal>
                <Reveal delay={120} className={styles.aboutContent}>
                    <div className={styles.aboutImage}>
                        <img src="/ahmed.jpg" alt="Ahmed Fathy" className={styles.profileImage} />
                    </div>
                    <div className={styles.aboutInfo}>
                        <p className={styles.aboutText}>
                            I am a Senior Full-Stack Developer specializing in React, Next.js, and Node.js, with a strong focus on building scalable,
                            high-performance web applications from frontend to backend. I design clean architectures, craft seamless user experiences
                            with modern CSS, and build robust REST and GraphQL APIs backed by Node.js, databases, and cloud-native tooling.
                            I love solving complex problems and turning ideas into reality through clean, production-ready code.
                        </p>
                        <div className={styles.aboutActions}>
                            <a href="/Ahmed_Fathy_Radwan_Senior_Full_Stack_Developer_CV.pdf" className="btn" download>
                                <FaDownload />
                                Download CV
                            </a>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
