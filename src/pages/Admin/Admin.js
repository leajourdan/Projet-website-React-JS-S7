import React, { useState, useEffect } from "react";
import "./Admin.css";
import AjouterAttraction from "../../components/AjouterAttraction/AjouterAttraction";
import NavLink from "../../components/NavLink/NavLink";
import AjouterTarif from "../../components/Ajouter Tarif/AjouterTarif";
import InfosParc from "../../components/InfosParcAdmin/InfosParc";

function Admin({ setPage }) {
  const [users, setUsers] = useState({});
  const [attractions, setAttractions] = useState([]);
  const [tarif, setTarif] = useState([]);
  const userToken = localStorage.getItem("usertoken");

  const handleAttractionClick = (attractionId) => {
    localStorage.setItem("attractionId", attractionId);
    setPage("ModifierAttraction");
  };
  const handleTarifClick = (TarifId) => {
    localStorage.setItem("TarifId", TarifId);
    setPage("ModifierTarif");
  }; // Changer la page vers ModifierTarif
  useEffect(() => {
    displayAttractions(userToken);
    displayUsers(userToken);
    displayTarifs(userToken);
  }, [attractions]);

  const displayUsers = (userToken) => {
    var xhr = new XMLHttpRequest();
    let uri = "https://api.cogform.fr/users";

    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          let userList = JSON.parse(xhr.responseText);
          // Convertir la liste d'utilisateurs en un objet où les clés sont les identifiants des utilisateurs
          let usersObject = {};
          userList.forEach((user) => {
            usersObject[user.id] = user;
          });
          setUsers(usersObject);
        } else {
          console.error("Error fetching users:", xhr.status);
        }
      }
    };

    xhr.open("GET", uri);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Authorization", "Bearer " + userToken);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send();
  };

  const handleDeleteUser = (userId) => {
    var xhr = new XMLHttpRequest();
    let uri = `https://api.cogform.fr/users/` + userId.toString();

    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          console.log("Supprimer l'utilisateur avec l'ID :", userId);
          // Ici, tu peux effectuer d'autres actions après la suppression de l'utilisateur
        } else {
          console.error("Error deleting user:", xhr.status);
        }
      }
    };

    xhr.open("DELETE", uri);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Authorization", "Bearer " + userToken);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send();
    // Ici, tu peux ajouter la logique pour supprimer l'utilisateur
  };

  const handlePromoteToAdmin = (userId) => {
    // Promouvoir l'utilisateur avec l'ID userId en tant qu'administrateur
    var xhr = new XMLHttpRequest();
    let uri = `https://api.cogform.fr/set_admin/` + userId.toString();

    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          console.log(
            "Promouvoir l'utilisateur avec l'ID :",
            userId,
            "en tant qu'administrateur"
          );
          // Ici, tu peux effectuer d'autres actions après la promotion de l'utilisateur en administrateur
        } else {
          console.error("Error promoting user to admin:", xhr.status);
        }
      }
    };

    xhr.open("PUT", uri);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Authorization", "Bearer " + userToken);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send();
    // Ici, tu peux ajouter la logique pour promouvoir l'utilisateur
  };

  const displayAttractions = (userToken) => {
    let requete = new XMLHttpRequest();
    requete.onreadystatechange = function () {
      if (requete.readyState === 4) {
        if (requete.status === 200) {
          let attractionList = JSON.parse(requete.responseText);
          setAttractions(attractionList);
        } else {
          console.error("Error fetching attractions:", requete.status);
        }
      }
    };

    requete.open("GET", "https://api.cogform.fr/attraction");
    requete.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    requete.setRequestHeader("Authorization", "Bearer " + userToken);
    requete.setRequestHeader("Content-Type", "application/json");
    requete.send();
  };
  const displayTarifs = (userToken) => {
    let requete = new XMLHttpRequest();
    requete.onreadystatechange = function () {
      if (requete.readyState === 4) {
        if (requete.status === 200) {
          let tarifList = JSON.parse(requete.responseText);
          setTarif(tarifList);
        } else {
          console.error("Error fetching tarifs:", requete.status);
        }
      }
    };

    requete.open("GET", "https://api.cogform.fr/tarif");
    requete.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    requete.setRequestHeader("Authorization", "Bearer " + userToken);
    requete.setRequestHeader("Content-Type", "application/json");
    requete.send();
  };
  return (
    <div className="page-admin">
      <div className="HeaderAdmin">
        <h1>Page Administrateur</h1>
        <div className="navbarAdmin">
          <a href="#AjouterAttraction"> Gestion des attractions</a>
          <a href="tarif"> Tarifs</a>
          <a href="#ListeUsers"> Gestion des utilisateurs</a>
          <a href="#InfosParc">Informations sur le parc</a>
        </div>
      </div>
      <div id="InfosParc">
        <h2>Informations sur le parc</h2>
        <div id="forminfosparc">
          <InfosParc />
        </div>
      </div>
      <div className="adm">
        <div className="AjouterAttraction">
          <AjouterAttraction />
        </div>
        <div className="ListeAttractionAdmin">
          <h2>Liste des attractions</h2>
          <ul>
            {attractions.map((attraction, index) => (
              <NavLink
                className="Attraction"
                lien="ModifierAttraction"
                texte={
                  <div>
                    <br></br>
                    <button
                      key={index}
                      onClick={() => handleAttractionClick(attraction.id)}
                    >
                      {attraction.nom}
                    </button>
                  </div>
                }
                setPage={setPage}
              />
            ))}
          </ul>
        </div>
      </div>
      <div className="tarif">
        <div className="AjouterTarif">
          <AjouterTarif />
        </div>
        <div className="ListeTarifAdmin">
          <h2>Liste des tarifs</h2>
          <ul>
            {tarif.map((tarif, index) => (
              <NavLink
                className="Tarif"
                lien="ModifierTarif"
                texte={
                  <div>
                    <br></br>
                    <button
                      key={index}
                      onClick={() => handleTarifClick(tarif.id)}
                    >
                      {tarif.nom}
                    </button>
                  </div>
                }
                setPage={setPage}
              />
            ))}
          </ul>
        </div>
      </div>

      <div id="ListeUsers">
        <h2>Gestion des utilisateurs</h2>

        <button>Liste des utilisateurs</button>
        <div id="ListUsers">
          <ul>
            {/* Utilise Object.keys() pour obtenir les clés de l'objet users, qui sont les identifiants des utilisateurs */}
            {Object.keys(users).map((userId) => (
              <li key={userId}>
                <span>
                  <img
                    src="https://img.icons8.com/?size=40&id=33191&format=png"
                    alt="Mickey"
                    style={{ width: "20px", marginRight: "5px" }}
                  />
                  {users[userId].pseudo}
                </span>
                <div id="bouton_users">
                  {!users[userId].admin ? (
                    <button
                      id="Promote"
                      onClick={() => handlePromoteToAdmin(userId)}
                    >
                      Promouvoir en admin
                    </button>
                  ) : null}
                  <button id="Suppr" onClick={() => handleDeleteUser(userId)}>
                    Supprimer
                  </button>
                  {/* Utilise une condition ternaire pour afficher le bouton Promouvoir en admin uniquement si la propriété admin du utilisateur est "false" */}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Admin;
