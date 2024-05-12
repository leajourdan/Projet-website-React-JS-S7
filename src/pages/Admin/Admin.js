import React, { useState } from "react";
import "./Admin.css";
import AjouterAttraction from "../../components/AjouterAttraction/AjouterAttraction";
function Admin(props) {
  xhr = new XMLHttpRequest();

  return (
    <div className="page-admin">
      <div className="HeaderAdmin">
        <h1> Page Administrateur</h1>
        <div className="navbarAdmin">
          <a href="#ListeAttractionsAdmin"> Liste des attractions</a>
          <a href="#AjouterAttraction"> Ajouter une attracion</a>
          <p> Liste des utilisateurs</p>
          <ul className="listeUsers"></ul>
          <a href="#InfosParc"> Informations sur le parc</a>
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
      <AjouterAttraction />

      <div id="ListeUsers">
        <h2>Liste des utilisateurs</h2>
        <p>ptdr bon courage</p>
      </div>
      <div id="InfosParc">
        <h2> Informations sur le parc</h2>
      </div>
    </div>
  );
}
export default Admin;
