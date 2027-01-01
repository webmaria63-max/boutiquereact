import React from 'react'

const FormulaireContact = () => {
    const [nom, SetNom]= useState("");
    const [email, SetEmail]= useState("");
    const [message, SetMessage]= useState("");
    const [envoye, SetEnvoye]= useState(false);
    const envoyer = (e) => {
  e.preventDefault();
  setEnvoye(true);
  setNom("");
  setEmail("");
  setMessage("");
};
{envoye && <p>Merci, votre message est envoyé</p>}
  return (
    <from onSubmit={envoyer}>
        <input type="text" 
        placeholder="Votre nom" 
        value={nom} 
        onChange={(e) => SetNom(e.target.value)} />
        <input type="email"
         placeholder="Votre email" 
         value={email} 
         onChange={(e) => SetEmail(e.target.value)} />
        <textarea placeholder="Message" 
        value={message} 
        onChange={(e) => SetMessage(e.target.value)}></textarea>
        <button type="submit">Envoyer</button>
    </from>
  )
}

export default FormulaireContact
