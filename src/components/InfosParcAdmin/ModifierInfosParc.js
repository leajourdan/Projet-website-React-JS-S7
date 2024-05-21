import React, { useState, useEffect } from "react";
import "./ModifierInfosParc.css";

function ModifierInfosParc({ setPage }) {
  const [formData, setFormData] = useState({
    nom: "",
    description: "",
  });

  const [message, setMessage] = useState("");

  let uri = "https://api.cogform.fr/parc";
  let dataParc; // on initialise une variable qui contientra les données reçu par l'API

  useEffect(() => {
    RecupInfosParc(); //On lance la fonction à chaque chargement du composant
  }, []);

  const RecupInfosParc = () => {
    //Fct qui récupère les infos du parc enregistré dans l'API
    const userToken = localStorage.getItem("usertoken");

    var xhr = new XMLHttpRequest();
    xhr.open("GET", uri);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");

    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4 && xhr.status === 200) {
        dataParc = JSON.parse(xhr.responseText);
        setFormData({
          nom: dataParc.nom,
          description: dataParc.description,
          id: dataParc.id,
        });
      }
    };
    xhr.send();
  };

  const ModifierInfo = ({ nom, description, id }) => {
    // fct qui permet de modifier les infos du parc
    var data = JSON.stringify({
      nom,
      description,
      id,
    });
    const userToken = localStorage.getItem("usertoken");

    var xhr = new XMLHttpRequest();
    uri = "https://api.cogform.fr/parc";

    xhr.open("PUT", uri);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader("Authorization", "Bearer " + userToken);

    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          setMessage("Informations modifiées");
        } else {
          console.error("Failed to modify Info. Status: ", xhr.status);
        }
      }
    };
    xhr.send(data);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    ModifierInfo({
      ...formData,
    });
  };

  return (
    <div id="HeaderInfos">
      <div className="HeaderAdmin">
        <h1>Page Administrateur</h1>
        <div className="navbarAdmin">
          <a href="#ModifierInfosParc">Informations sur le parc</a>

          <a href="#AjouterAttraction"> Gestion des attractions</a>
          <a href="#AjouterTarif"> Tarifs</a>
          <a href="#ListeUsers"> Gestion des utilisateurs</a>
          <a onClick={() => setPage("home")}> Accueil</a>
        </div>
      </div>
      <div id="ModifierInfosParc">
        <div className="wrapperModifier">
          <form action="#" className="myinfo" onSubmit={handleSubmit}>
            <h2 id="Modifierinfo">Modifier les informations sur le parc</h2>

            <div className="input-fieldModifier">
              <label htmlFor="nom">Nom du parc</label>

              <input
                type="text"
                name="nom"
                placeholder="Nom du parc"
                value={formData.nom}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-fieldModifier">
              <label htmlFor="description">Description</label>

              <textarea
                name="description"
                placeholder="Description du parc"
                value={formData.description}
                onChange={handleChange}
                required
                rows="5"
              />
            </div>

            <button type="submit" className="ModifInfo">
              Enregistrer les modifications
            </button>
            <p id="ErrorMessage">{message}</p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ModifierInfosParc;
