import './App.css'
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Section from "./Components/Section";
import Produits from "./data/produits";
import ProductList from "./Components/Prodactliste";

const App = () => {
  return (
    <>
      <Header />

      <Section titre="Nos produits">
        <ProductList products={Produits} />
      </Section>

      <Footer />
    </>
  );
};

export default App;