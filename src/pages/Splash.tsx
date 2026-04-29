import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import styles from './Splash.module.css';

export default function Splash() {
  const navigate = useNavigate();

  return (
    <motion.main
      className={styles.container}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="main"
      aria-label="Välkomstsida"
    >
      <div className={styles.content}>
        <motion.div
          className={styles.logoArea}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className={styles.shapes}>
            <div className={styles.circle} />
            <div className={styles.diamond} />
            <div className={styles.triangle} />
            <div className={styles.squiggle} />
            <div className={styles.dots} />
          </div>
          <div className={styles.logo}>
            <svg viewBox="0 0 100 100" className={styles.logoSvg} aria-hidden="true">
              <path
                d="M50 10 C30 10, 15 25, 15 45 C15 65, 50 90, 50 90 C50 90, 85 65, 85 45 C85 25, 70 10, 50 10Z"
                fill="none"
                stroke="white"
                strokeWidth="3"
              />
              <circle cx="50" cy="42" r="8" fill="none" stroke="white" strokeWidth="2.5" />
              <path d="M42 58 Q50 65 58 58" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
        </motion.div>

        <motion.h1
          className={styles.title}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          Where It&apos;s @
        </motion.h1>

        <motion.p
          className={styles.subtitle}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          Ticketing made easy
        </motion.p>

        <motion.button
          className={styles.enterBtn}
          onClick={() => navigate('/events')}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Gå till evenemang"
        >
          Utforska evenemang
        </motion.button>
      </div>

      <div className={styles.pagination} aria-hidden="true">
        <span className={`${styles.dot} ${styles.active}`} />
        <span className={styles.dot} />
        <span className={styles.dot} />
      </div>
    </motion.main>
  );
}
