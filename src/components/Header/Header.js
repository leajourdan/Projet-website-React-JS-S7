import React, { useState } from "react";
import "./Header.css";
import Title from "../Title/Title";
import Button from "../Button/Button";
import NavLink from "../NavLink/NavLink";
import NavBar from "../NavBar/NavBar";
function Header({ setPage }) {
  const uri = "https://api.cogform.fr/me";
  const but = document.getElementsByClassName("buttonHeader");
  const fetchUserInfo = () => {
    const userToken = localStorage.getItem("usertoken");
    // Vérification si le token utilisateur est présent
    if (!userToken) {
      console.error("Token utilisateur introuvable !");
      return;
    }

    var xhr = new XMLHttpRequest();
    xhr.addEventListener("readystatechange", function () {
      if (this.readyState === 4) {
        if (this.status === 200) {
          const responseData = JSON.parse(this.responseText);
          const pseudo = responseData.pseudo;
          console.log("Pseudo de l'utilisateur connecté :", pseudo);
          but.setAttribute("nom", "bonjour " + pseudo);
        } else {
          console.error(
            "Erreur lors de la récupération des informations de l'utilisateur :",
            this.statusText
          );
        }
      }
    });

    xhr.open("GET", uri);
    xhr.setRequestHeader("Authorization", `Bearer ${userToken}`); // Envoi du token utilisateur dans l'en-tête Authorization
    xhr.send();
  };

  // Appel de la fonction pour récupérer les informations de l'utilisateur
  fetchUserInfo();

  return (
    <div className="App">
      <div className="hautHeader">
        <Title setPage={setPage} />
        <Button
          nom="Mon Compte"
          className="buttonHeader"
          lien="form"
          setPage={setPage}
        />
      </div>
      <NavBar setPage={setPage} />
      <hr />
    </div>
  );
}
export default Header;
