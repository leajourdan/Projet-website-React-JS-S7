import React from "react";
import "./Billets.css";
import Button from "../../components/Button/Button";
import Slider from "../../components/Slider/Slider";
import Header from "../../components/Header/Header";
function Billets({ setPage }) {

  var xhr = new XMLHttpRequest();
  let uri = "https://api.cogform.fr/tarif";

  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4) {
      if (xhr.status === 200) {
        let reponse = JSON.parse(xhr.responseText);
        
      } else {
        console.error("Error fetching users:", xhr.status);
      }
    }
  };

  xhr.open("GET", uri);
  xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
  xhr.setRequestHeader("Content-Type", "application/json");
  xhr.send();

  return (
    <div className="billlets">
      <h2> REGARDE CA MARCHE</h2>
      <p>Blblablabla</p>
      <h2> Plan du parc</h2>
      <img src="" alt="Plan du parc" />
    </div>
  );
}

export default Billets;
