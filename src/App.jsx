import { useState } from "react";
import { Routes, Route, Link } from "react-router";
import Inicio from "./pages/Inicio";
import Carrito from "./pages/Carrito";
import NoEncontrada from "./pages/NoEncontrada";
import Detalle from "./pages/Detalle";

const App = () => {
  const [carrito, setCarrito] = useState([]);

  // "prev" es siempre el carrito más reciente que React tiene guardado
  const agregarAlCarrito = (producto) => {
    setCarrito((prev) => {
      const yaEsta = prev.find((item) => item.id === producto.id);

      if (yaEsta) {
        return prev.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item,
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const quitarDelCarrito = (id) => {
    setCarrito((prev) => prev.filter((item) => item.id !== id));
  };

  // Resta 1 y, si la cantidad llega a 0, el producto sale del carrito
  const restarDelCarrito = (id) => {
    setCarrito((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, cantidad: p.cantidad - 1 } : p))
        .filter((p) => p.cantidad > 0),
    );
  };

  const totalPiezas = carrito.reduce((total, item) => total + item.cantidad, 0);

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">
          Taquito Shop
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
