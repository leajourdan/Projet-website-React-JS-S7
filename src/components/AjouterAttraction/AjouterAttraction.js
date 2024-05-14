import React, { useState } from "react";
import "./AjouterAttraction.css";

function AjouterAttraction(props) {
  const [id, setId] = useState(0); // Define id state variable

  const uri = "https://api.cogform.fr/attraction";

  const sendAttraction = (
    {
  nom,
  description,
  type,
  status,
  duree,
  age_minimum,
  date_creation,
  image,
  accessibilite,
  commentaires,
  id,
  attente,
}
  ) => {
    const data = JSON.stringify({
      nom,
      description,
      type:0,
      status:true,
      duree: parseInt(duree, 10),
      age_minimum: parseInt(age_minimum, 10),
      date_creation: "2024-05-14",
      image,
      accessibilit: 0,
      commentaires: [],
      id: id + 1, // Increment id
      attente: parseInt(attente, 10),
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
          setId(id + 1); // Update id state
        } else {
          console.error("Failed to add attraction. Status: ", xhr.status);
          console.log;
        }
      }
    };
    xhr.send(data);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const attractionData = {
      nom: formData.get("nom"),
      description: formData.get("description"),
      duree: formData.get("duree"),
      age_minimum: formData.get("age_minimum"),
      image: formData.get("image"),
      commentaires: formData.get("commentaires"),
      attente: formData.get("attente"),
      
    };
    sendAttraction(attractionData);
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
