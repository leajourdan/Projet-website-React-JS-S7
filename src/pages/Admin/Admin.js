import React, { useState } from "react";
import "./Admin.css";

function Admin(props) {
  let uri =
    "https://api.cogform.fr/docs#/attractions/create_attraction_attraction_post";
  const Attraction = document.getElementById("attracion");
  const handleClick = () => {
    const sendAttraction = (
      nom,
      description,
      duree,
      age_minimum,
      image,
      commentaires,
      id,
      attente
    ) => {
      var data = JSON.stringify({
        nom: "string",
        description: "string",
        type: 0,
        status: true,
        duree: 0,
        age_minimum: 0,
        date_creation: "2024-05-09",
        image: "string",
        accessibilite: 0,
        commentaires: [],
        id: 0,
        attente: 0,
      });

      var xhr = new XMLHttpRequest();
      xhr.open("POST", uri);
      xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
      xhr.setRequestHeader("Content-Type", "application/json");
      xhr.send(data);
    };
    const form = document.getElementById("myattraction");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      sendAttraction(
        e.target[0].value,
        e.target[1].value,
        e.target[2].value,
        e.target[3].value,
        e.target[4].value,
        e.target[5].value,
        id++,
        e.target[6].value
      );
    });
  };

  return (
    <div className="page-admin">
      <div className="HeaderAdmin">
        <h1> Page Administrateur</h1>
        <div className="navbarAdmin">
          <a href=".ListeAttractionsAdmin"> Liste des attractions</a>
          <a href=".wrapperAdminForm"> Ajouter une attracion</a>
          <a href=".ListeUsers"> Liste des utilisateurs</a>
          <a href=".InfosParc"> Informations sur le parc</a>
        </div>
      </div>
      <div className="ListeAttractionsAdmin">
        <h2>Liste des attractions</h2>
        <p>
          {" "}
          afficher la liste comme en mode users et rajouter un bouton "modifier"
          et en fin de form mettre un bouton supprimer ou modifier{" "}
        </p>
      </div>

      <div className="wrapperAdminForm">
        <form action="#" className="myattraction" /*onSubmit={handleSubmit}*/>
          <div className="parent">
            <h2>Ajouter une attraction</h2>

            <div className="part">
              <div className="input-fieldAdmin">
                <input type="text" placeholder="Nom de l'attraction" required />
              </div>
              <div className="input-fieldAdmin">
                <input type="text" placeholder="Description" required />
              </div>
              <div className="input-fieldAdmin">
                <input type="number" placeholder="Durée en minutes" required />
              </div>
            </div>
            <div className="part">
              <div className="input-fieldAdmin">
                <input type="number" placeholder="Age minimum" />
              </div>
              <div className="input-fieldAdmin">
                <input type="url" placeholder="Lien de l'image" />
              </div>
              <div className="input-fieldAdmin">
                <input type="text" placeholder="Ajouter un commentaire" />
              </div>
              <div className="input-fieldAdmin">
                <input type="number" placeholder="Temps d'attente" required />
              </div>
            </div>

            <button type="submit" className="buttonAdmin">
              Enregistrer
            </button>
          </div>
        </form>
      </div>
      <div className="ListeUsers">
        <h2>Liste des utilisateurs</h2>
        <p>ptdr bon courage</p>
      </div>
      <div className="InfosParc">
        <h2> Informations sur le parc</h2>
      </div>
    </div>
  );
}
export default Admin;
