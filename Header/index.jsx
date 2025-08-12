import epicLogo from '/assets/footer-icons/Epic_Games_Shield.svg';
import fortniteLogo from '/assets/outros/logoFortnite.svg';
import globe from '/assets/outros/icons8-globe.png';
import search from '/assets/outros/icons8-pesquisar.svg';
import close from '/assets/outros/icons8-excluir.svg';
import Button from '../Button';
import styles from './header.module.css';
import ChevronDownIcon from '../ChevronDownIcon';

export default function Header() {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.global_header}>
          <div className={styles.logoepic}>
            <img src={epicLogo} alt="logo epic" />
            <ChevronDownIcon />
          </div>
          <nav className={styles.global_header_nav}>
            <img src={fortniteLogo} alt="logo fortnite" />
            <div className={styles.global_header_drawer}>
              <ul className={styles.nav_list}>
                <li>Descubra</li>
                <li>Minha Biblioteca</li>
                <li>
                  Criar
                  <ChevronDownIcon />
                </li>
                <li>
                  Loja de itens <ChevronDownIcon />
                </li>
                <li>Clube</li>
                <li>Noticias</li>
                <li>
                  Mais <ChevronDownIcon />
                </li>
              </ul>
              <div className={styles.toolbar}>
                <div className={styles.toolbar_input}>
                  <div className={styles.toolbar_search}>
                    <img src={search} alt="icone de busca" />
                  </div>
                  <input type="search" placeholder="Procurar" />
                  <div className={styles.toolbar_close}>
                    <img src={close} alt="icone de fechar" />
                  </div>
                </div>
                <button className={styles.toolbar_lang} title="idioma">
                  <img
                    src={globe}
                    alt="logo de globo mundial representando linguagem"
                  />
                </button>
                <div className={styles.toolbar_btn}>
                  <Button button="Entrar" />
                </div>
              </div>
              <Button button="Download" />
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
