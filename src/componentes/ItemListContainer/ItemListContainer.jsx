import { useEffect, useState } from 'react';
import { Item } from '../Item/Item';
import styles from './ItemListContainer.module.css';
export function ItemListContainer({ mensaje }) {

  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    fetch('/data/productos.json')

      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error('Error al cargar productos');
        }
        return respuesta.json();
      })

      .then((datos) => {
        setProductos(datos);
      })

      .catch((error) => {
        setError(error.message);
      })

      .finally(() => {
        setCargando(false);
      });

  }, []);

  if (cargando) {
    return <p>Cargando productos...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (

    <div>
      <h2 className={styles.titulo}>
        {mensaje}
      </h2>

      <div className={styles.productos}>
        {productos.map(prod => (

          <Item
            key={prod.id}
            {...prod}
          />

        ))}
      </div>
    </div>
  );
}