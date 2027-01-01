import React from 'react'

const BarreRecherche = ( { value, onChange }) => {
  return (
    <div>
      <input
        type="text"
        placeholder="Rechercher un produit"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export default BarreRecherche
