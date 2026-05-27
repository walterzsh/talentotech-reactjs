import styles from './Header.module.css';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className={styles.header}>
      <h2>CompuCraft</h2>

      <nav>
        <ul className={styles.navList}>
          <li>
            <Link to="/">Inicio</Link>
          </li>

          <li>
            <Link to="/productos">Productos</Link>
          </li>

          <li>
            <Link to="/carrito">Carrito</Link>
          </li>
        </ul>
      </nav>

    </header>
  );
}

export default Header;