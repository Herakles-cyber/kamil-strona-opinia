import styles from './Hero.module.css'
import profile from '../../assets/kamil.jpg'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <img src={profile} alt="Kamil – zdjęcie" className={styles.avatar} />
      <div className={styles.copy}>
        <h1>Twoja opinia jest dla mnie ważna!</h1>
        <p>Jeśli skorzystałeś/aś z mojej pomocy, zostaw krótką opinię – pomoże to innym pacjentom.</p>
      </div>
    </section>
  )
}
