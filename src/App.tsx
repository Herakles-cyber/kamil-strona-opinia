import styles from "./App.module.css";
import Hero from "./components/Hero/Hero";
import Footer from "./components/Footer/Footer";
import Button from "./components/Button/Button";

export default function App() {
  return (
    <div className={styles.app}>
      <main className={`${styles.container} ${styles.section}`}>
        <div className={styles.card}>
          <Hero />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 12,
              marginTop: 16,
            }}
          >
            <Button
              href="https://www.znanylekarz.pl/twoj-profil"
              target="_blank"
            >
              Wystaw opinię na ZnanyLekarz
            </Button>
            <Button
              href="https://g.page/r/TwojGooglePlaceID/review"
              target="_blank"
              variant="outline"
            >
              Wystaw opinię w Google
            </Button>
          </div>

          <details className={styles.instructions}>
            <summary>Jak dodać opinię? (instrukcja)</summary>
            <ol className={styles.steps}>
              <li>Kliknij w jeden z przycisków powyżej.</li>
              <li>Zaloguj się (jeśli strona poprosi).</li>
              <li>Wpisz krótką opinię i zatwierdź.</li>
            </ol>
          </details>
        </div>
      </main>

      <Footer className={`${styles.container} ${styles.footer}`} />
    </div>
  );
}
