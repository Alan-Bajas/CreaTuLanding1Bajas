import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";
import styles from "./NavBar.module.css";

function NavBar() {
  return (
    <nav className={styles.nav}>
      <h1 className={styles.logo}>Alan Bajas | CM & Ads</h1>

      <ul className={styles.links}>
        <li>
          <Link className={styles.link} to="/">Inicio</Link>
        </li>

        <li>
          <Link className={styles.link} to="/servicios">Servicios</Link>
        </li>

        {/* CATEGORÍAS (clave para la consigna) */}
        <li>
          <Link className={styles.link} to="/categoria/community">
            Community Manager
          </Link>
        </li>

        <li>
          <Link className={styles.link} to="/categoria/publicidad">
            Publicidad Digital
          </Link>
        </li>

        <li>
          <Link className={styles.link} to="/portfolio">Portafolio</Link>
        </li>

        <li>
          <Link className={styles.link} to="/contacto">Contacto</Link>
        </li>
      </ul>

      <CartWidget />
    </nav>
  );
}

export default NavBar;
