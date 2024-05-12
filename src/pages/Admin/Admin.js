import React, { useState } from "react";
import "./Admin.css";
import AjouterAttraction from "../../components/AjouterAttraction/AjouterAttraction";

function Admin(props) {
  const [users, setUsers] = useState([]);

  const displayUsers = () => {
    var xhr = new XMLHttpRequest();
    let uri = "https://api.cogform.fr/users";
    var userToken = localStorage.getItem("usertoken");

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
