import styles from './footerlinks.module.css';

export default function FooterLinks() {
  return (
    <>
      <div className={styles.footer_links}>
        <div className={styles.footer_links_column}>
          <h2>Principal</h2>
          <ul>
            <li>Inicio</li>
            <li>Passse de Batalha</li>
            <li>Assistir</li>
            <li>Baixe o Fortnite</li>
            <li>Novidades</li>
          </ul>
        </div>
        <div className={styles.footer_links_column}>
          <h2>Mais</h2>
          <ul>
            <li>Perguntas frequentes</li>
            <li>EULA</li>
            <li>Competitivo</li>
            <li>Cartão de V-Bucks</li>
            <li>Devolver ou cancelar compra</li>
          </ul>
        </div>
        <div className={styles.footer_links_column}>
          <h2>Suporte</h2>
          <ul>
            <li>Ajuda</li>
            <li>Rgras da Comunidade</li>
            <li>Diretrizes de Parceria</li>
            <li>Cosplay</li>
          </ul>
        </div>
      </div>
    </>
  );
}
