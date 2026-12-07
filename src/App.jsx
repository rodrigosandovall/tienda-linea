import { Routes, Route, Link } from "react-router";
import Inicio from "./pages/Inicio";
import Carrito from "./pages/Carrito";
import NoEncontrada from "./pages/NoEncontrada";
const App = () => {
  return (
    <>
      <nav>
        <Link to="/">Inicio</Link> | <Link to="/carrito">Carrito</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="*" element={<NoEncontrada />} />
      </Routes>
    </>
  );
};

export default App;
