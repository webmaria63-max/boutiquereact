const Header = ({nombreArticles}) => (
    <header className="header">
        <h1 className="header__logo"> Ma Boutique </h1>
        <nav className="header__nav">
            <a href='#'>Accueil</a>
            <a href='#'> Produits</a>
           <a href="#panier">Panier ({nombreArticles})</a>
            </nav>
            </header>

);
export default Header;