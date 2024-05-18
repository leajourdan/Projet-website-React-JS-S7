import React, { useState } from "react";
import "./AjouterTarif.css";

function AjouterTarif(props) {
  const [formData, setFormData] = useState({
    nom: "",
    prix: "",
    description: "",
  });

  const uri = "https://api.cogform.fr/tarif";

  const sendTarif = ({ nom,prix, description}) => {
    const data = JSON.stringify({
      nom,
      prix,
      description,
      status:true,
      type: 0,
    });
    const userToken = localStorage.getItem("usertoken");

    const xhr = new XMLHttpRequest();
    xhr.open("POST", uri);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader("Authorization", "Bearer " + userToken);

    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          console.log("Tarif added successfully");
          document.getElementById("ErrorMessage").innerText =
            "Tarif ajoutée";
          // Réinitialiser les valeurs du formulaire après l'ajout
          setFormData({
            nom: "",
            prix:"",
            description: "",
          });
        } else {
          console.error("Failed to add Tarif. Status: ", xhr.status);
          console.log(this.responseText);
        }
      }
    };
    xhr.send(data);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Mettre à jour l'état du formulaire avec les nouvelles valeurs
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendTarif(formData);
  };

  return (
    <div className="AjouterTarif">
      <div className="wrapperAdminForm">
        <form onSubmit={handleSubmit} className="mytarif">
          <h2 id="AjouterTarif">Ajouter un Tarif</h2>
          <div className="input-fieldAjouter">
            <input
              type="text"
              name="nom"
              placeholder="Nom du Tarif"
              value={formData.nom}
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-fieldAjouter">
            <input
              type="text"
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-fieldAjouter">
            <input
              type="number"
              name="prix"
              placeholder="Prix en euros"
              value={formData.prix}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="buttonAjouter">
            Enregistrer
          </button>
          <p id="ErrorMessage"></p>
        </form>
      </div>
    </div>
  );
}

export default AjouterTarif;
