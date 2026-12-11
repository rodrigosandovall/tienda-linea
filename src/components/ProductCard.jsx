import { Link } from "react-router";

const ProductCard = ({ id, titulo, precio, descripcion, imagen, rating }) => {
  return (
    <article>
      <img src={imagen} alt={titulo} />
      <h2>
        <Link to={`/producto/${id}`}>{titulo}</Link>
      </h2>
      <p>${precio}</p>
      <p>{descripcion}</p>
      <p>⭐ {rating}</p>
    </article>
  );
};

export default ProductCard;
