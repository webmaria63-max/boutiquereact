import "./App.css";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Section from "./Components/Section";
import Produits, { categories } from "./data/produits";
import ProductList from "./Components/ProductList";
import { useState } from "react";
import Panier from "./Components/Panier";
import CategoryFilter from "./Components/CategoryFilter";
import BarreRecherche from "./Components/BarreRecherche";
import FormulaireContact from "./Components/FormulaireContact";
import FormulaireCommande from "./Components/FormulaireCommande";

const App = () => {
  const [panier, setPanier] = useState([]);
  const [favoris, setFavoris] = useState([]);
  const [categorie, setCategorie] = useState("Tous");
  const [recherche, setRecherche] = useState("");
  const [nomCommande, setNomCommande] = useState("");

  const ajouterAuPanier = (produit) => {
    setNomCommande("");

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

  const confirmerCommande = (nom) => {
    setPanier([]);
    setNomCommande(nom || "client");
  };

  const produitsFiltres = Produits.filter((p) =>
    (categorie === "Tous" || p.category === categorie) &&
    p.title.toLowerCase().includes(recherche.toLowerCase())
  );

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
        <BarreRecherche
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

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

          {panier.length > 0 && (
            <FormulaireCommande
              onConfirmer={confirmerCommande}
            />
          )}

          {nomCommande && (
            <p>
              Merci {nomCommande}, votre commande est enregistrée
            </p>
          )}
        </Section>
      </div>

      <Section titre="Contactez-nous">
        <FormulaireContact />
      </Section>

      <Footer />
    </>
  );
};

export default App;