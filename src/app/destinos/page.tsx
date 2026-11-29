import { destinos } from '@/data/destinos';
import CardDestino from '@/components/CardDestino';
import styles from './page.module.css';

export default function DestinosPage() {
  return (
    <section>
      <h1 className={styles.titulo}>Destinos em Destaque</h1>
      <p className={styles.subtitulo}>
        Confira nossa seleção especial de lugares para conhecer.
      </p>

      <div className={styles.grid}>
        {destinos.map((destino) => (
          <CardDestino key={destino.id} destino={destino} />
        ))}
      </div>
    </section>
  );
}