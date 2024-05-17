import React, { useState } from "react";
import "./ModifierAttraction.css";

function ModifierAttraction({ setPage }) {
  const attractionId = localStorage.getItem("attractionId");

  const [formData, setFormData] = useState({
    nom: "",
    description: "",
    duree: "",
    age_minimum: "",
    image: "",
    commentaires: "",
  });

  let uri = "https://api.cogform.fr/attraction/";

  const ModifierAttraction = ({
    nom,
    description,
    duree,
    age_minimum,
    image,
  }) => {
    var data = JSON.stringify({
      nom,
      description,
      type: 0,
      status: true,
      duree: parseInt(duree, 10),
      age_minimum: parseInt(age_minimum, 10),
      date_creation: "2024-05-14",
      image,
      accessibilite: 0,
      commentaires: [],
      id: 0,
      attente: 0,
    });
    const userToken = localStorage.getItem("usertoken");

    var xhr = new XMLHttpRequest();

    xhr.open("PUT", uri + attractionId);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader("Authorization", "Bearer " + userToken);

    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          console.log("Attraction modifiée");
          document.getElementById("ErrorMessage").innerText =
            "Attraction modifiée";
        } else {
          console.error("Failed to add attraction. Status: ", xhr.status);
          console.log;
        }
      }
    };
    xhr.send(data);
  };

  const deleteAttraction = () => {
    var xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
      if (this.readyState === 4) {
        if (this.status === 200) {
          console.log("attraction supprimée");
        } else {
          console.error("ca marche paaas", xhr.status);
        }
      }
    };

    xhr.open("DELETE", uri + attractionId);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader("Authorization", "Bearer " + userToken);

    xhr.send();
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
    ModifierAttraction(formData);
  };

  return (
    <div className="FormModifier">
      <div className="wrapperModifier">
        <form action="#" className="myattraction" onSubmit={handleSubmit}>
          <h2 id="ModifierAttraction">Modifier l'attraction</h2>

          <div className="part">
            <div className="input-fieldModifier">
              <input
                type="text"
                placeholder="Nom de l'attraction"
                value={formData.nom}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-fieldModifier">
              <input
                type="text"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-fieldModifier">
              <input
                type="number"
                placeholder="Durée en minutes"
                value={formData.duree}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="part">
            <div className="input-fieldModifier">
              <input
                type="number"
                placeholder="Age minimum"
                value={formData.age_minimum}
                onChange={handleChange}
              />
            </div>
            <div className="input-fieldModifier">
              <input
                type="url"
                placeholder="Lien de l'image"
                value={formData.image}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="BoutonsModifier">
            <button type="submit" className="buttonModif">
              Enregistrer les modifications
            </button>
            <button
              type="submit"
              className="buttonSupp"
              onClick={deleteAttraction}
            >
              Supprimer
            </button>
          </div>
          <p id="ErrorMessage"></p>
        </form>
      </div>
    </div>
  );
}
export default ModifierAttraction;
