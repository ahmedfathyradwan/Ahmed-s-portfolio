import styles from "./Hero.module.css";

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.heroContent}>
                <h1 className={styles.heroTitle}>
                    Hello, I&apos;m <br />
                    <span className={styles.highlight}>Ahmed Radwan</span>
                </h1>
                <h4 className={styles.heroSubtitle}>
                    I'm a Web Developer
                </h4>
            </div>
        </section>
    );
}
