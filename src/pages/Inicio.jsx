import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

const Inicio = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [categorias, setCategorias] = useState([]);
  const [busquedaCategoria, setBusquedaCategoria] = useState("");
  useEffect(() => {
    const traer = async () => {
      try {
        const respuesta = await fetch("https://dummyjson.com/products?limit=0");
        if (!respuesta.ok)
          throw new Error("No se pudieron cargar los productos");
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
      try {
        const respuesta = await fetch(
          "https://dummyjson.com/products/category-list",
        );
        if (!respuesta.ok)
          throw new Error("No se pudieron cargar las categorías");
        const data = await respuesta.json();
        setCategorias(data);
      } catch (err) {
        console.error(err);
      }
    };
    traerCategorias();
  }, []);

  const productosFiltrados = productos.filter(
    (producto) =>
      producto.title.toLowerCase().includes(busqueda.toLowerCase()) &&
      (busquedaCategoria === "" || producto.category === busquedaCategoria),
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
          setBusqueda(event.target.value);
        }}
      />
      <label htmlFor="categories"> Categorías:</label>
      <select
        id="categories"
        value={busquedaCategoria}
        onChange={(event) => {
          setBusquedaCategoria(event.target.value);
        }}
      >
        <option value="">Todas</option>
        {categorias.map((categoria) => {
          return (
            <option key={categoria} value={categoria}>
              {categoria}
            </option>
          );
        })}
      </select>
      {productosFiltrados.length === 0 && <p>No se encontraron productos 😕</p>}
      <p>
        Mostrando {productosFiltrados.length} de {productos.length} productos
      </p>
      <div className="catalogo">
        {productosFiltrados.map((producto) => (
          <ProductCard
            key={producto.id}
            id={producto.id}
            titulo={producto.title}
            precio={producto.price}
            descripcion={producto.description}
            imagen={producto.thumbnail}
            rating={producto.rating}
          />
        ))}
      </div>
    </main>
  );
};
export default Inicio;
