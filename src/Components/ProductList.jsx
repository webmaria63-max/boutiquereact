import ProductCard from "./ProductCard";

const ProductList = ({ produits, ajouterAuPanier, favoris, basculerFavori }) => {
  if (produits.length === 0) {
    return <p className="empty">Aucun produit</p>;
  }

  return (
    <div className="product-list">
      {produits.map((produit) => (
        <ProductCard
          key={produit.id}
          title={produit.title}
          price={produit.price}
          thumbnail={produit.thumbnail}
          discountPercentage={produit.discountPercentage}
          stock={produit.stock}
          onAjouter={()=> ajouterAuPanier(produit)}
          estFavori={favoris.includes(produit.id)}
          onFavori={() => basculerFavori(produit.id)}
        />
      ))}
    </div>
  );
};

export default ProductList;