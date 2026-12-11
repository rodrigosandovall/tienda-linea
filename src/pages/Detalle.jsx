import { useParams } from "react-router";
import { useState, useEffect } from "react";
const Detalle = () => {
  const [error, setError] = useState(null);
  const { id } = useParams();
  const [producto, setProducto] = useState(null);

  useEffect(() => {
    const traerProducto = async () => {
      try {
        // 🆕
        const respuesta = await fetch(`https://dummyjson.com/products/${id}`);
        if (!respuesta.ok) throw new Error("Producto no encontrado"); // 1️⃣
        const data = await respuesta.json();
        setProducto(data);
      } catch (err) {
        // 🆕
        console.error(err);
        setError("Este producto no existe 😕"); // 2️⃣
      }
    };
    traerProducto();
  }, [id]);

  if (error) return <p>{error}</p>;
  if (!producto) return <p>Cargando producto...</p>;

  return (
    <main>
      <h1>{producto.title}</h1>

      <div>
        {producto.images.map((imagen) => (
          <img key={imagen} src={imagen} alt={producto.title} width="200" />
        ))}
      </div>

      <p>${producto.price}</p>
      <p>{producto.description}</p>
      <p>Categoría: {producto.category}</p>
      <p>⭐ {producto.rating}</p>
      <p>Disponibles: {producto.stock}</p>
      {producto.stock < 10 && <p>⚠️ ¡Últimas piezas!</p>}
    </main>
  );
};

export default Detalle;
