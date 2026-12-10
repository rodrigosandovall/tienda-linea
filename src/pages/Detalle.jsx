import { useParams } from "react-router";
import { useState, useEffect } from "react";
const Detalle = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);

  useEffect(() => {
    const traerProducto = async () => {
      const respuesta = await fetch(`https://dummyjson.com/products/${id}`);
      const data = await respuesta.json();
      setProducto(data);
    };
    traerProducto();
  }, [id]);

  if (!producto) return <p>Cargando producto...</p>;

  return (
    <main>
      <h1>{producto.title}</h1>
      <p>${producto.price}</p>
    </main>
  );
};

export default Detalle;
