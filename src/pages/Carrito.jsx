import { Link } from "react-router";

const Carrito = ({
  carrito,
  agregarAlCarrito,
  restarDelCarrito,
  quitarDelCarrito,
}) => {
  const totalPagar = carrito.reduce(
    (total, item) => total + item.price * item.cantidad,
    0,
  );

  if (carrito.length === 0) {
    return (
      <main>
        <h1>Tu carrito</h1>
        <p>Tu carrito está vacío 🛒</p>
        <Link to="/">Ver productos</Link>
      </main>
    );
  }

  return (
    <main>
      <h1>Tu carrito</h1>

      {carrito.map((item) => (
        <article key={item.id}>
          <img src={item.thumbnail} alt={item.title} width="80" />
          <h2>{item.title}</h2>
          <p>${item.price}</p>
          <p>
            <button onClick={() => restarDelCarrito(item.id)}>➖</button>{" "}
            Cantidad: {item.cantidad}{" "}
            <button onClick={() => agregarAlCarrito(item)}>➕</button>
          </p>
          <p>Subtotal: ${(item.price * item.cantidad).toFixed(2)}</p>
          <button onClick={() => quitarDelCarrito(item.id)}>🗑️ Quitar</button>
        </article>
      ))}

      <h2>Total a pagar: ${totalPagar.toFixed(2)}</h2>
    </main>
  );
};

export default Carrito;
