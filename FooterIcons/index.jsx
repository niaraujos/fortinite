import styles from './footerIcons.module.css';
import epicLogo from '/assets/footer-icons/Epic_Games_Shield.svg';
import censorship from '/assets/outros/fortnite-BR.webp';
import android from '/assets/footer-icons/android-logo.svg';
import unreal from '/assets/footer-icons/Unreal_Engine.svg';
import pcgame from '/assets/footer-icons/pc-game-logo.svg';
import playstation from '/assets/footer-icons/playstation.svg';
import playstation4 from '/assets/footer-icons/ps4-logo.svg';
import playstation5 from '/assets/footer-icons/ps5-logo.svg';
import xbox from '/assets/footer-icons/xbox-logo.svg';
import nitendo2 from '/assets/footer-icons/nitendo2.svg';
import serieslogo from '/assets/footer-icons/series-logo.svg';
import onestore from '/assets/footer-icons/ONE-store.svg';
import apple from '/assets/footer-icons/apple.svg';
import nitendo from '/assets/footer-icons/switch-line.svg';

export default function FooterIcons() {
  return (
    <>
      <div className={styles.footer_icons}>
        <ul className={styles.footer_icons_links}>
          <li className={styles.footer_icons_li} title="Epic Games">
            <a href="https://store.epicgames.com/pt-BR/p/fortnite">
              <img src={epicLogo} alt="" />
            </a>
          </li>
          <li className={styles.footer_icons_li} title="Unreal Engine">
            <a href="https://www.unrealengine.com/pt-BR">
              <img src={unreal} alt="" />
            </a>
          </li>
          <li className={styles.footer_icons_li} title="Jogo de PC">
            <a href="https://www.fortnite.com/download?lang=pt-BR">
              <img src={pcgame} alt="" />
            </a>
          </li>
          <li className={styles.footer_icons_li} title="Play Station">
            <a href="https://www.playstation.com/pt-br/games/fortnite/">
              <img src={playstation} alt="" />
            </a>
          </li>
          <li className={styles.footer_icons_li} title="Play Station 5">
            <a href="https://www.playstation.com/pt-br/games/fortnite/">
              <img src={playstation5} alt="" />
            </a>
          </li>
          <li className={styles.footer_icons_li} title="Play Station 4">
            <a href="https://www.playstation.com/pt-br/games/fortnite/">
              <img src={playstation4} alt="" />
            </a>
          </li>
          <li className={styles.footer_icons_li} title="Xbox">
            <a href="https://www.xbox.com/pt-BR/games/store/fortnite/bt5p2x999vh2">
              <img src={xbox} alt="" />
            </a>
          </li>
          <li className={styles.footer_icons_li} title="Xbox Series S|X">
            <a href="https://www.xbox.com/pt-BR/games/store/fortnite/bt5p2x999vh2">
              <img src={serieslogo} alt="" />
            </a>
          </li>
          <li className={styles.footer_icons_li} title="Nitendo Switch">
            <a href="https://www.nintendo.com/us/store/products/fortnite-switch/">
              <img src={nitendo} alt="" />
            </a>
          </li>
          <li className={styles.footer_icons_li} title="Nitendo Switch 2">
            <a href="https://www.nintendo.com/us/store/products/fortnite-switch/">
              <img src={nitendo2} alt="" />
            </a>
          </li>
          <li className={styles.footer_icons_li} title="Android">
            <a href="https://store.epicgames.com/pt-BR/download/android?lang=pt-BR&p=fortnite">
              <img src={android} alt="" />
            </a>
          </li>
          <li className={styles.footer_icons_li} title="Apple">
            <a href="https://store.epicgames.com/pt-BR/p/fortnite">
              <img src={apple} alt="" />
            </a>
          </li>
          <li className={styles.footer_icons_li} title="One Store">
            <a href="https://m.onestore.co.kr/ko-kr/apps/appsDetail.omp?prodId=0000779798">
              <img src={onestore} alt="" />
            </a>
          </li>
        </ul>
        <div className={styles.censorship_footer}>
          <img src={censorship} alt="imagem censura +12 anos" />
          <div className={styles.censorship_footer_text}>
            <p>Violência / Linguajar inapropriado</p>
            <hr></hr>
            <p>Compras On-line / Interação com usuários</p>
          </div>
        </div>
      </div>
    </>
  );
}
