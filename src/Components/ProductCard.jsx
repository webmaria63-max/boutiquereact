import { formatPrix } from "../utils/format";

const ProductCard = ({ title, price, thumbnail, discountPercentage, stock , onAjouter , estFavori, onFavori}) => {
  const estPromo = discountPercentage > 10; 
  const stockLimité = stock < 10; 

  return (
    <article className="card">
      <div className="card__badges">
        {estPromo && <span className="badge badge--promo">Promo</span>}
        {stockLimité && <span className="badge badge--stock">Stock limité</span>}
      </div>
      <img className="card__image" src={thumbnail} alt={title} />
      <h3 className="card__title">{title}</h3>
      <p className="card__price">{formatPrix(price)}</p>
      <div className="card__actions">
        <button
          className={`card__fav${estFavori ? " card__fav--actif" : ""}`}
          onClick={onFavori}
        >
          {estFavori ? "♥" : "♡"}
        </button>
        <button className="card__button" onClick={onAjouter}> Ajouter au panier </button>
      </div>
    </article>
  );
};
export const categories = ["beauty", "fragrances", "groceries"];
export default ProductCard;