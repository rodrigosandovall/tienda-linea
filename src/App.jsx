import { useState } from "react";
import { Routes, Route, Link } from "react-router";
import Inicio from "./pages/Inicio";
import Carrito from "./pages/Carrito";
import NoEncontrada from "./pages/NoEncontrada";
import Detalle from "./pages/Detalle";

const App = () => {
  const [carrito, setCarrito] = useState([]);

  const agregarAlCarrito = (producto) => {
    const yaEsta = carrito.find((item) => item.id === producto.id);

    if (yaEsta) {
      setCarrito(
        carrito.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item,
        ),
      );
    } else {
      setCarrito([...carrito, { ...producto, cantidad: 1 }]);
    }
  };

  const quitarDelCarrito = (id) => {
    setCarrito(carrito.filter((item) => item.id !== id));
  };

  const restarDelCarrito = (id) => {
    const item = carrito.find((p) => p.id === id);

    if (item.cantidad === 1) {
      quitarDelCarrito(id);
    } else {
      setCarrito(
        carrito.map((p) =>
          p.id === id ? { ...p, cantidad: p.cantidad - 1 } : p,
        ),
      );
    }
  };

  const totalPiezas = carrito.reduce((total, item) => total + item.cantidad, 0);

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">
          🛒 NombreDeTuTienda
        </Link>
        <div className="nav-links">
          <Link to="/">Inicio</Link>
          <Link to="/carrito">Carrito ({totalPiezas})</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route
          path="/carrito"
          element={
            <Carrito
              carrito={carrito}
              agregarAlCarrito={agregarAlCarrito}
              restarDelCarrito={restarDelCarrito}
              quitarDelCarrito={quitarDelCarrito}
            />
          }
        />
        <Route
          path="/producto/:id"
          element={<Detalle agregarAlCarrito={agregarAlCarrito} />}
        />
        <Route path="*" element={<NoEncontrada />} />
      </Routes>
    </>
  );
};

export default App;
