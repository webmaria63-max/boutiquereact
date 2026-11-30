import { formatPrix } from "../utils/format";

const ProductCard = ({ title, price, thumbnail, discountPercentage, stock }) => {
  const estPromo = discountPercentage > 10;
  const stockLimite = stock < 10;

  return (
    <article className="card">
      <div className="card__badges">
        {estPromo && <span className="badge badge--promo">Promo</span>}
        {stockLimite && <span className="badge badge--stock">Stock limité</span>}
      </div>
      <img className="card__image" src={thumbnail} alt={title} />
      <h3 className="card__title">{title}</h3>
      <p className="card__price">{formatPrix(price)}</p>
      <button className="card__button">Ajouter au panier</button>
    </article>
  );
};

export default ProductCard;