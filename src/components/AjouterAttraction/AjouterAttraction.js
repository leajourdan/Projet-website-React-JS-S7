import React, { useState } from "react";
import "./AjouterAttraction.css";

function AjouterAttraction(props) {
  const [id, setId] = useState(0); // Define id state variable

  const uri =
    "https://api.cogform.fr/docs#/attractions/create_attraction_attraction_post";

  const sendAttraction = (
    nom,
    description,
    duree,
    age_minimum,
    image,
    commentaires,
    attente
  ) => {
    const data = JSON.stringify({
      nom,
      description,
      duree: parseInt(duree, 10),
      age_minimum: parseInt(age_minimum, 10),
      image,
      commentaires: [],
      id: id + 1, // Increment id
      attente: parseInt(attente, 10),
    });

    const xhr = new XMLHttpRequest();
    xhr.open("POST", uri);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.onload = function () {
      if (xhr.status === 200) {
        console.log("Attraction added successfully");
        setId(id + 1); // Update id state
      } else {
        console.error("Failed to add attraction. Status: ", xhr.status);
      }
    };
    xhr.send(data);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    sendAttraction(
      formData.get("nom"),
      formData.get("description"),
      formData.get("duree"),
      formData.get("age_minimum"),
      formData.get("image"),
      formData.get("commentaires"),
      formData.get("attente")
    );
  };

  return (
    <div className="wrapperAdminForm">
      <form onSubmit={handleSubmit} className="myattraction">
        <div className="parent">
          <h2 id="AjouterAttraction">Ajouter une attraction</h2>
          <div className="part">
            <div className="input-fieldAdmin">
              <input
                type="text"
                name="nom"
                placeholder="Nom de l'attraction"
                required
              />
            </div>
            <div className="input-fieldAdmin">
              <input
                type="text"
                name="description"
                placeholder="Description"
                required
              />
            </div>
            <div className="input-fieldAdmin">
              <input
                type="number"
                name="duree"
                placeholder="Durée en minutes"
                required
              />
            </div>
          </div>
          <div className="part">
            <div className="input-fieldAdmin">
              <input
                type="number"
                name="age_minimum"
                placeholder="Age minimum"
              />
            </div>
            <div className="input-fieldAdmin">
              <input type="url" name="image" placeholder="Lien de l'image" />
            </div>
            <div className="input-fieldAdmin">
              <input
                type="text"
                name="commentaires"
                placeholder="Ajouter un commentaire"
              />
            </div>
            <div className="input-fieldAdmin">
              <input
                type="number"
                name="attente"
                placeholder="Temps d'attente"
                required
              />
            </div>
          </div>
          <button type="submit" className="buttonAdmin">
            Enregistrer
          </button>
        </div>
      </form>
    </div>
  );
}

export default AjouterAttraction;
