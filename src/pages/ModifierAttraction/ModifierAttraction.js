import React, { useState, useEffect } from "react";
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

  const [message, setMessage] = useState("");

  let uri = "https://api.cogform.fr/attraction/";

  useEffect(() => {
    fetchAttractionDetails();
  }, []);

  const fetchAttractionDetails = () => {
    const userToken = localStorage.getItem("usertoken");

    var xhr = new XMLHttpRequest();
    xhr.open("GET", uri + attractionId);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Authorization", "Bearer " + userToken);

    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4 && xhr.status === 200) {
        const data = JSON.parse(xhr.responseText);
        setFormData({
          nom: data.nom,
          description: data.description,
          duree: data.duree.toString(),
          age_minimum: data.age_minimum.toString(),
          image: data.image,
          commentaires: data.commentaires.join(", "), //On ajoute une virgule à la fin pour discriminer entre les commentaires (séparations)
        });
      }
    };
    xhr.send();
  };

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
      date_creation: "2024-05-14", //On fixe la date pour des question de simplicité
      image,
      accessibilite: 0, //De même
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
          setMessage("Attraction modifiée");
          setTimeout(() => {
            setMessage("");
            setPage("admin");
          }, 2000); // Afficher le message pendant 2 secondes avant de rediriger
        } else {
          console.error("Failed to modify attraction. Status: ", xhr.status);
        }
      }
    };
    xhr.send(data);
  };

  const SupprimerAttraction = () => {
    const userToken = localStorage.getItem("usertoken");

    var xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
      if (this.readyState === 4) {
        if (this.status === 200) {
          console.log("Attraction supprimée");
          setMessage("Attraction supprimée");
          setTimeout(() => {
            setMessage("");
            setPage("admin");
          }, 2000); // Afficher le message pendant 2 secondes avant de rediriger
        } else {
          console.error(
            "Erreur dans la suppresion de l'attraction. Status: ",
            xhr.status
          );
        }
      }
    };

    xhr.open("DELETE", uri + attractionId);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader("Authorization", "Bearer " + userToken);

    xhr.send();
  };

  const GérerChangement = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    ModifierAttraction({
      ...formData,
      duree: parseInt(formData.duree, 10),
      age_minimum: parseInt(formData.age_minimum, 10),
    });
  };

  return (
    <div className="FormModifier">
      <div className="wrapperModifier">
        <button className="bouton_retour" onClick={(e) => setPage("admin")}>
          <img src="/Images/back.png" alt="back" />
          Retour
        </button>
        <form action="#" className="myattraction" onSubmit={handleSubmit}>
          <h2 id="ModifierAttraction">Modifier l'attraction</h2>

          <div className="part">
            <div className="input-fieldModifier">
              <label htmlFor="nom">Nom de l'attraction</label>
              <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={GérerChangement}
                required
              />
            </div>
            <div className="input-fieldModifier">
              <label htmlFor="description">Description</label>
              <input
                type="text"
                name="description"
                value={formData.description}
                onChange={GérerChangement}
                required
              />
            </div>
            <div className="input-fieldModifier">
              <label htmlFor="duree">Durée en minutes</label>

              <input
                type="number"
                name="duree"
                value={formData.duree}
                onChange={GérerChangement}
                required
              />
            </div>
          </div>
          <div className="part">
            <div className="input-fieldModifier">
              <label htmlFor="age_minimum">Âge minimum</label>

              <input
                type="number"
                name="age_minimum"
                value={formData.age_minimum}
                onChange={GérerChangement}
              />
            </div>
            <div className="input-fieldModifier">
              <label htmlFor="image">Lien de l'image</label>

              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={GérerChangement}
              />
            </div>
          </div>
          <div className="BoutonsModifier">
            <button type="submit" className="buttonModif">
              Enregistrer les modifications
            </button>
            <button
              type="button"
              className="buttonSupp"
              onClick={SupprimerAttraction}
            >
              Supprimer
            </button>
          </div>
          <p id="ErrorMessage">{message}</p>
        </form>
      </div>
    </div>
  );
}

export default ModifierAttraction;
