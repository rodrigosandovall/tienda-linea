import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

const Inicio = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [busqueda, setBUsqueda] = useState("");
  const [categorias, setCategorias] = useState([]);
  const [busquedaCategoria, setBusquedaCategoria] = useState("");
  console.log(busqueda);
  useEffect(() => {
    const traer = async () => {
      try {
        const respuesta = await fetch("https://dummyjson.com/products");
        const data = await respuesta.json();
        setProductos(data.products);
      } catch (err) {
        console.error(err);
        setError("No se pudieron cargar los productos 😢");
      } finally {
        setCargando(false);
      }
    };
    traer();
  }, []);

  useEffect(() => {
    const traerCategorias = async () => {
      const respuesta = await fetch(
        "https://dummyjson.com/products/category-list",
      );
      const data = await respuesta.json();
      setCategorias(data);
    };
    traerCategorias();
  }, []);

  const productosFiltrados = productos.filter((producto) =>
    producto.title.toLowerCase().includes(busqueda.toLowerCase()),
  );

  if (error) {
    return <p>{error}</p>;
  }
  if (cargando) {
    return <p>Cargando datos</p>;
  }
  return (
    <main>
      <label htmlFor="buscador">Buscar producto:</label>
      <input
        id="buscador"
        type="text"
        value={busqueda}
        onChange={(event) => {
          setBUsqueda(event.target.value);
        }}
      />
      <select
        value={busquedaCategoria}
        onChange={(event) => {
          setBusquedaCategoria(event.target.value);
        }}
      >
        {categorias.map((categoria) => {
          return (
            <option key={categoria} value={categoria}>
              {categoria}
            </option>
          );
        })}
      </select>
      {productosFiltrados.map((producto) => (
        <ProductCard
          key={producto.id}
          titulo={producto.title}
          precio={producto.price}
          descripcion={producto.description}
          imagen={producto.thumbnail}
          rating={producto.rating}
        />
      ))}
    </main>
  );
};
export default Inicio;
