const Panier = ({ panier, supprimerDuPanier }) => {
  if (panier.length === 0) {
    return <p>Votre panier est vide</p>;
  }

  const total = panier.reduce((somme, p) => somme + p.price, 0);

  return (
    <div>
      {panier.map((p) => (
        <div key={p.id}>
          <span>{p.title} - {p.price} € </span>

          <button onClick={() => supprimerDuPanier(p.id)}>
            Supprimer
          </button>
        </div>
      ))}

      <p>Total : {total.toFixed(2)} €</p>
    </div>
  );
};

export default Panier;