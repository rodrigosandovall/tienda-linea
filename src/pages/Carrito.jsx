const Carrito = ({ carrito }) => {
  if (carrito.length === 0) {
    return (
      <main>
        <h1>Tu carrito</h1>
        <p>Tu carrito está vacío 🛒</p>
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
          <p>Cantidad: {item.cantidad}</p>
        </article>
      ))}
    </main>
  );
};

export default Carrito;
