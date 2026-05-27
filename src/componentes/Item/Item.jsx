import styles from './Item.module.css';
import { Link } from 'react-router-dom';

export function Item({
  id,
  nombre,
  precio,
  stock,
  imagen
}) {

  return (

    <div className={styles.card}>
      <img
        src={imagen}
        alt={nombre}
        className={styles.imagen}
      />

      <h3>{nombre}</h3>
      <p>Precio: ${precio}</p>
      <p>Stock disponible: {stock}</p>

      <Link to={`/producto/${id}`}>
        <button>
          Ver detalle
        </button>
      </Link>
    </div>
  );
}