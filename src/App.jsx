import './App.css';
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Section from "./Components/Section";
import Produits, { categories } from "./data/produits";
import ProductList from "./Components/ProductList";
import { useState } from "react";
import Panier from "./Components/Panier";
import CategoryFilter from "./Components/CategoryFilter";

const App = () => {
  const [panier, setPanier] = useState([]);
  const [favoris, setFavoris] = useState([]);
  const [categorie, setCategorie] = useState("Tous");

  const ajouterAuPanier = (produit) => {
    setPanier((ancien) =>
      ancien.some((p) => p.id === produit.id)
        ? ancien
        : [...ancien, produit]
    );
  };

  const supprimerDuPanier = (id) => {
    setPanier(panier.filter((p) => p.id !== id));
  };

  const basculerFavori = (id) => {
    if (favoris.includes(id)) {
      setFavoris(favoris.filter((f) => f !== id));
    } else {
      setFavoris([...favoris, id]);
    }
  };

  const produitsFiltres = categorie === "Tous"
    ? Produits
    : Produits.filter((p) => p.category === categorie);

  return (
    <>
      <Header nombreArticles={panier.length} />

      <Section titre="Catégories">
        <CategoryFilter
          categories={categories}
          categorie={categorie}
          setCategorie={setCategorie}
        />
      </Section>

      <Section titre="Nos produits">
        <ProductList
          produits={produitsFiltres}
          ajouterAuPanier={ajouterAuPanier}
          favoris={favoris}
          basculerFavori={basculerFavori}
        />
      </Section>

      <div id="panier">
        <Section titre="Mon panier">
          <Panier
            panier={panier}
            supprimerDuPanier={supprimerDuPanier}
          />
        </Section>
      </div>

      <Footer />
    </>
  );
};

export default App;