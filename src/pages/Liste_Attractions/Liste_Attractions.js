import React, { useEffect, useState } from "react";
import AttractionCard from "../../components/Attraction/AttractionCard";
import "./Liste_Attraction.css";

function Liste_Attraction({ setPage }) {
  return (
    <div className="containerAttraction">
      <div className="card">
        <AttractionCard
          lienImage="./Images/D100.jpg"
          nom="Peter Pan's Flight"
          tempsReel="70 min"
          lienAttraction="#"
        />
      </div>
      <div className="card">
        <AttractionCard
          lienImage="./Images/D100.jpg"
          nom="Big Thunder Mountain"
          tempsReel="70 min"
          lienAttraction="#"
        />
      </div>
      <div className="card">
        <AttractionCard
          lienImage="./Images/D100.jpg"
          nom="It's a small world"
          tempsReel="35 min"
          lienAttraction="#"
        />
      </div>
    </div>
  );
}
export default Liste_Attraction;
/*

const users = document.getElementById("attraction");
let uri = "https://api.cogform.fr/attraction";
{
}
const sendUser = (nom,description,duree,age_minimum, image, comentaires, attente ) => {
  var data = JSON.stringify({
    nom: "string",
    description: "string",
    type: 0,
    status: true,
    duree: 0,
    age_minimum: 0,
    date_creation: "2024-05-06",
    image: "string",
    accessibilite: 0,
    commentaires: [],
    id: 0,
    attente: 0,
  });

  var xhr = new XMLHttpRequest();
  xhr.addEventListener("readystatechange", function () {
    getUsers();
  });
  xhr.open("POST", uri);
  xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
  xhr.setRequestHeader("Content-Type", "application/json");

  xhr.send(data);
};

const getUsers = () => {
  var xhr = new XMLHttpRequest();
  xhr.addEventListener("readystatechange", function () {
    if (this.readyState === 4) {
      let userList = JSON.parse(this.responseText);
      displayUsers(userList);
    }
  });

  xhr.open("GET", uri);
  xhr.setRequestHeader("X-API-Key", " ");
  xhr.setRequestHeader("Content-Type", "application/json");

  xhr.send();
};

const displayUsers = (userList) => {
  users.innerHTML = "";

  userList.forEach((usr) => {
    let listItem = document.createElement("p");
    listItem.innerText = `${usr.prenom} ${usr.nom}`;

    users.appendChild(listItem);
  });
};

const form = document.getElementById("myform");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  sendUser(e.target[0].value, e.target[1].value, e.target[2].value);
});

getUsers();
*/