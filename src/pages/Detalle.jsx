import { useParams } from "react-router";
import { useState, useEffect } from "react";

// Al darle una "key" distinta por cada id, React crea un DetalleProducto
// nuevo cuando cambia el producto, con su estado (producto, error) limpio.
const Detalle = ({ agregarAlCarrito }) => {
  const { id } = useParams();
  return (
    <DetalleProducto key={id} id={id} agregarAlCarrito={agregarAlCarrito} />
  );
};

const DetalleProducto = ({ id, agregarAlCarrito }) => {
  const [error, setError] = useState(null);
  const [producto, setProducto] = useState(null);

  useEffect(() => {
    const traerProducto = async () => {
      try {
        const respuesta = await fetch(`https://dummyjson.com/products/${id}`);
        if (!respuesta.ok) throw new Error("Producto no encontrado");
        const data = await respuesta.json();
        setProducto(data);
      } catch (err) {
        console.error(err);
        setError("Este producto no existe 😕");
      }
    };
    traerProducto();
  }, [id]);

  if (error) return <p>{error}</p>;
  if (!producto) return <p>Cargando producto...</p>;

  return (
    <main>
      <div className="detalle">
        <div className="galeria">
          {producto.images.map((imagen) => (
            <img key={imagen} src={imagen} alt={producto.title} />
          ))}
        </div>

        <div className="detalle-info">
          <h1>{producto.title}</h1>
          <p className="precio">${producto.price}</p>
          <p>{producto.description}</p>
          <p>Categoría: {producto.category}</p>
          <p>⭐ {producto.rating}</p>
          <p>Disponibles: {producto.stock}</p>
          {producto.stock < 10 && <p className="aviso">⚠️ ¡Últimas piezas!</p>}
          <button onClick={() => agregarAlCarrito(producto)}>
            Agregar al carrito 🛒
          </button>
        </div>
      </div>
    </main>
  );
};

export default Detalle;
