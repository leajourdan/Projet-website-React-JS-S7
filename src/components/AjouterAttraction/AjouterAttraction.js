import React, { useState } from "react";
import "./AjouterAttraction.css";

function AjouterAttraction(props) {
  const [formData, setFormData] = useState({
    nom: "",
    description: "",
    duree: "",
    age_minimum: "",
    image: "",
    commentaires: "",
    
  });

  const uri = "https://api.cogform.fr/attraction";

  const sendAttraction = ({
    nom,
    description,
    duree,
    age_minimum,
    image,
    commentaires,
    attente,
  }) => {
    const data = JSON.stringify({
      nom,
      description,
      type: 0,
      status: true,
      duree: parseInt(duree, 10),
      age_minimum: parseInt(age_minimum, 10),
      date_creation: "2024-05-14",
      image,
      accessibilite: 0,
      commentaires: commentaires,
      id: 0,
      attente: 0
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
          console.log("Attraction added successfully");
           document.getElementById("ErrorMessage").innerText =
             "Attraction ajoutée";
          // Réinitialiser les valeurs du formulaire après l'ajout
          setFormData({
            nom: "",
            description: "",
            duree: "",
            age_minimum: "",
            image: "",
            commentaires: "",
            attente: 0,
          });
        } else {
          console.error("Failed to add attraction. Status: ", xhr.status);
          console.log;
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
    sendAttraction(formData);
  };

  return (
    <div className="wrapperAdminForm">
      <form onSubmit={handleSubmit} className="myattraction">
        <div className="parent">
          <h2 id="AjouterAttraction">Ajouter une attraction</h2>
          <div className="input-fieldAdmin">
            <input
              type="text"
              name="nom"
              placeholder="Nom de l'attraction"
              value={formData.nom}
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-fieldAdmin">
            <input
              type="text"
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-fieldAdmin">
            <input
              type="number"
              name="duree"
              placeholder="Durée en minutes"
              value={formData.duree}
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-fieldAdmin">
            <input
              type="number"
              name="age_minimum"
              placeholder="Age minimum"
              value={formData.age_minimum}
              onChange={handleChange}
            />
          </div>
          <div className="input-fieldAdmin">
            <input
              type="url"
              name="image"
              placeholder="Lien de l'image"
              value={formData.image}
              onChange={handleChange}
            />
          </div>
          <div className="input-fieldAdmin">
            <input
              type="text"
              name="commentaires"
              placeholder="Ajouter un commentaire"
              value={formData.commentaires}
              onChange={handleChange}
            />
          </div>
          <div className="input-fieldAdmin">
            <input
              type="number"
              name="attente"
              placeholder="Temps d'attente"
              value={formData.attente}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="buttonAdmin">
            Enregistrer
          </button>
          <p id="ErrorMessage"></p>
        </div>
      </form>
    </div>
  );
}

export default AjouterAttraction;
