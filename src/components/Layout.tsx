import Link from 'next/link';
import styles from './Layout.module.css';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.container}>
          <Link href="/" className={styles.logo}>
            Portal de Viagens
          </Link>
          <nav className={styles.nav}>
            <Link href="/" className={styles.link}>
              Início
            </Link>
            <Link href="/destinos" className={styles.link}>
              Destinos
            </Link>
          </nav>
        </div>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Portal de Viagens. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}