import { useParams } from 'react-router-dom';

function ProductoDetalle() {
  const { id } = useParams();
  return (

    <div>
      <h1>Detalle del Producto</h1>
      <p>
        ID del producto: {id}
      </p>
    </div>
  );
}

export default ProductoDetalle;