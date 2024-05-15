import React, { useState, useEffect } from "react";
import "./Admin.css";
import AjouterAttraction from "../../components/AjouterAttraction/AjouterAttraction";

function Admin(props) {
  const [users, setUsers] = useState({});
  const [attractions, setAttractions] = useState([]);
  const [details, setDetails] = useState([]);
  let idAtt = props.idAttractions;
  const userToken = localStorage.getItem("usertoken");
  useEffect(() => {
    displayAttractions(userToken);
    displayUsers(userToken);
  }, []);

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

  const displayAttractionDetails = (userToken) => {
    let requete = new XMLHttpRequest();
    requete.onreadystatechange = function () {
      if (requete.readyState === 4) {
        if (requete.status === 200) {
          let attractionDetails = JSON.parse(requete.responseText);
          setDetails(attractionDetails);
        } else {
          console.error("Error fetching details:", requete.status);
        }
      }
    };
    requete.open("GET", "https://api.cogform.fr/attraction/" + idAtt);
    requete.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    requete.setRequestHeader("Content-Type", "application/json");
    requete.send();
  };

  return (
    <div className="page-admin">
      <div className="HeaderAdmin">
        <h1>Page Administrateur</h1>
        <div className="navbarAdmin">
          <a href="#ListeAttractionsAdmin">Liste des attractions</a>
          <a href="#AjouterAttraction">Ajouter une attraction</a>
          <a href="#InfosParc">Informations sur le parc</a>
        </div>
      </div>
      <div className="adm">
        <div className="ListeAttractionsAdmin"></div>
        <AjouterAttraction />
        <button onClick={displayAttractions}>Liste des attractions</button>
        <ul>
          {attractions.map((attraction, index) => (
            <button
              onClick={displayAttractionDetails}
              key={index}
              idAttractions={attraction.id}
            >
              {attraction.nom}
            </button>
          ))}
        </ul>

        <div id="ListeUsers">
          <button onClick={displayUsers}>Liste des utilisateurs</button>
          <ul>
            {/* Utilise Object.keys() pour obtenir les clés de l'objet users, qui sont les identifiants des utilisateurs */}
            {Object.keys(users).map((userId) => (
              <li key={userId}>
                <span>{users[userId].pseudo}</span>
                <button onClick={() => handleDeleteUser(userId)}>
                  Supprimer
                </button>
                <button onClick={() => handlePromoteToAdmin(userId)}>
                  Promouvoir en admin
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div id="InfosParc">
        <h2>Informations sur le parc</h2>
      </div>
    </div>
  );
}

export default Admin;
