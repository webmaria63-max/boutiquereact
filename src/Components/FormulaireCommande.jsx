import { useState } from "react";

const FormulaireCommande = ({ onConfirmer }) => {
  const [form, setForm] = useState({
    nom: "",
    adresse: "",
    telephone: "",
    paiement: "Paiement à la livraison"
  });

  const modifier = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const confirmer = (e) => {
    e.preventDefault();
    onConfirmer(form.nom);
  };

  return (
    <form onSubmit={confirmer}>
      <input
        name="nom"
        placeholder="Nom"
        value={form.nom}
        onChange={modifier}
      />

      <input
        name="adresse"
        placeholder="Adresse"
        value={form.adresse}
        onChange={modifier}
      />

      <input
        name="telephone"
        type="tel"
        placeholder="Téléphone"
        value={form.telephone}
        onChange={modifier}
      />

      <select
        name="paiement"
        value={form.paiement}
        onChange={modifier}
      >
        <option>Paiement à la livraison</option>
        <option>Carte bancaire</option>
      </select>

      <button type="submit">Confirmer la commande</button>
    </form>
  );
};

export default FormulaireCommande;