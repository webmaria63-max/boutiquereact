import ProductCard from "./ProductCard";

const ProductList = ({ products }) => {
  if (products.length === 0) {
    return <p className="vide">Aucun produit</p>;
  }

  return (
    <div className="product-list">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          title={p.title}
          price={p.price}
          thumbnail={p.thumbnail}
          discountPercentage={p.discountPercentage}
          stock={p.stock}
        />
      ))}
    </div>
  );
};

export default ProductList;
