import React, { useState, useEffect } from "react";
import "./Admin.css";
import AjouterAttraction from "../../components/AjouterAttraction/AjouterAttraction";
import NavLink from "../../components/NavLink/NavLink";
import AjouterTarif from "../../components/Ajouter Tarif/AjouterTarif";
import ModifierInfosParc from "../../components/InfosParcAdmin/ModifierInfosParc";

function Admin({ setPage }) {
  const [users, setUsers] = useState({});
  const [attractions, setAttractions] = useState([]);
  const [tarif, setTarif] = useState([]);
  const userToken = localStorage.getItem("usertoken");

  const handleAttractionClick = (attractionId) => {
    //FcT qui permet de rediriger l'admin vers la page de modification de l'attraction cliquée
    localStorage.setItem("attractionId", attractionId);
    setPage("ModifierAttraction");
  };
  const handleTarifClick = (TarifId) => {
    //même chose pour le tarif
    localStorage.setItem("TarifId", TarifId);
    setPage("ModifierTarif");
  };
  useEffect(() => {
    // au chargement de la page on affiche les attraction, utilisateurs et tarifs enregistré dans l'API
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
            usersObject[user.id] = user; // pour chaque utilisateur dans l'API , on le remplit dans userList avec son pseudo et son id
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

  const SupprimerUser = (userId) => {
    //Fct qui permet de supprimer l'utilisateur de la ligne concernée
    var xhr = new XMLHttpRequest();
    let uri = `https://api.cogform.fr/users/` + userId.toString(); //userId est un entier

    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          console.log("Supprimer l'utilisateur avec l'ID :", userId);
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
  };

  const PromouvoirUser = (userId) => {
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
      <ModifierInfosParc setPage={setPage} />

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

      <div className="ListeUsers">
        <h2>Gestion des utilisateurs</h2>
        <div id="ListUsers">
          <ul>
            {/*On utilise Object.keys() pour obtenir les clés de l'objet users, qui sont les identifiants des utilisateurs */}
            {Object.keys(users).map((userId) => (
              <li key={userId}>
                <div id="PseudoUser">
                  <span>
                    <img
                      src="https://img.icons8.com/?size=30&id=102271&format=png"
                      alt="Mickey"
                      style={{ width: "20px", marginRight: "5px" }}
                    />
                    {users[userId].pseudo}
                  </span>
                </div>
                <div id="bouton_users">
                  {!users[userId].admin ? ( // si admin est false on affiche la bouton promouvoir
                    <button id="Promote" onClick={() => PromouvoirUser(userId)}>
                      Promouvoir en admin
                    </button>
                  ) : null}
                  <button id="Suppr" onClick={() => SupprimerUser(userId)}>
                    Supprimer
                  </button>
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
