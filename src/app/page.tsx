import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.titulo}>Descubra o seu próximo destino</h1>
      <p className={styles.subtitulo}>
        Explore roteiros incríveis, conheça novas culturas e planeje a viagem dos seus sonhos com o nosso portal.
      </p>
      <Link href="/destinos" className={styles.botao}>
        Ver Destinos
      </Link>
    </section>
  );
}