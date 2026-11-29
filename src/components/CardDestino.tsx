import { Destino } from '@/data/destinos';
import styles from './CardDestino.module.css';

interface CardDestinoProps {
  destino: Destino;
}

export default function CardDestino({ destino }: CardDestinoProps) {
  return (
    <article className={styles.card}>
      <img
        src={destino.imagem}
        alt={`Foto de ${destino.nome}`}
        className={styles.imagem}
      />
      <div className={styles.conteudo}>
        <span className={styles.pais}>{destino.pais}</span>
        <h2 className={styles.titulo}>{destino.nome}</h2>
        <p className={styles.descricao}>{destino.descricao}</p>
      </div>
    </article>
  );
}