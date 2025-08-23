import styles from './Footer.module.css'

export default function Footer({ className = '' }: { className?: string }) {
  const year = new Date().getFullYear()
  return (
    <footer className={`${styles.footer} ${className}`}>
      <div className={styles.row}>
        <span>© {year} Opinia dla Kamila</span>
        <a href="mailto:kontakt@opiniadlakamila.pl" className={styles.link}>kontakt@opiniadlakamila.pl</a>
      </div>
    </footer>
  )
}
