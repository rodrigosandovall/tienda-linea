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
      <div className="filtros">
        <label htmlFor="buscador">Buscar producto:</label>
        <input
          id="buscador"
          type="text"
          placeholder="Ej. iPhone"
          value={busqueda}
          onChange={(event) => setBusqueda(event.target.value)}
        />

        <label htmlFor="categorias">Categoría:</label>
        <select
          id="categorias"
          value={busquedaCategoria}
          onChange={(event) => setBusquedaCategoria(event.target.value)}
        >
          <option value="">Todas</option>
          {categorias.map((categoria) => (
            <option key={categoria} value={categoria}>
              {categoria}
            </option>
          ))}
        </select>
      </div>

      <p className="contador">
        Mostrando {productosFiltrados.length} de {productos.length} productos
      </p>

      {productosFiltrados.length === 0 && <p>No se encontraron productos 😕</p>}

      <div className="catalogo">
        {productosFiltrados.map((producto) => (
          <ProductCard
            key={producto.id}
            id={producto.id}
            titulo={producto.title}
            precio={producto.price}
            imagen={producto.thumbnail}
            rating={producto.rating}
          />
        ))}
      </div>
    </main>
  );
};

export default Inicio;
