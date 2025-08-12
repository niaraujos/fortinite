import Button from '../Button';
import FooterIcons from '../FooterIcons';
import FooterLinks from '../FooterLinks';
import styles from './footer.module.css';

export default function Footer() {
  return (
    <>
      <section className={styles.footer}>
        <div className={styles.footer_top}>
          <img src="" alt="" />
          <ul>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
          </ul>
        </div>
        <hr />
        <FooterLinks />
        <hr></hr>
        <FooterIcons />
        <hr></hr>
        <div className={styles.footer_bottom}>
          <p>
            © 2025, Epic Games, Inc. Epic, Epic Games, o logotipo da Epic Games,
            Fortnite, o logotipo do Fortnite, Unreal, Unreal Engine 4 e UE4 são
            marcas comerciais ou registradas da Epic Games, Inc. nos Estados
            Unidos da América e em outros lugares. Todos os direitos reservados.
          </p>

          <ul>
            <li>
              <a href="https://www.epicgames.com/site/pt-BR/tos">
                Termos de Serviço
              </a>
            </li>
            <li>
              <a href="https://www.epicgames.com/site/pt-BR/privacypolicy">
                Politica de privacidade
              </a>
            </li>
            <li>
              <a href="https://safety.epicgames.com/pt-BR">
                Segurança e Proteção
              </a>
            </li>
          </ul>
          <div>
            <Button button="voltar ao topo" />
          </div>
        </div>
      </section>
    </>
  );
}
