import React from 'react'

const CategoryFilter = ({ categories, categorie, setCategorie }) => {
  return (
    <div className="category-filter">
      <button
        className={categorie === "Tous" ? "active" : ""}
        onClick={() => setCategorie("Tous")}
      >
        Tous
      </button>

      {categories.map((cat) => (
        <button
          key={cat}
          className={categorie === cat ? "active" : ""}
          onClick={() => setCategorie(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;