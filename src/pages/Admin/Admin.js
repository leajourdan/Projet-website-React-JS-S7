import React, { useState, useEffect } from "react";
import "./Admin.css";
import AjouterAttraction from "../../components/AjouterAttraction/AjouterAttraction";

function Admin(props) {
  const [users, setUsers] = useState([]);
  const [attractions, setAttractions] = useState([]);
  const [details, setDetails] = useState([]);
  let idAtt= props.idAttractions;
  useEffect(() => {
    const userToken = localStorage.getItem("usertoken");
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
          setUsers(userList);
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
            <button onClick={displayAttractionDetails} key={index} idAttractions={attraction.id}>
              {attraction.nom}
            </button> 
          ))}
        </ul>

        <div id="ListeUsers">
          <button onClick={displayUsers}>Liste des utilisateurs</button>
          <ul>
            {users.map((user, index) => (
              <li key={index}>{user.pseudo}</li>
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
