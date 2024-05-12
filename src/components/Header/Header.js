import React, { useState, useEffect } from "react";
import "./Header.css";
import Title from "../Title/Title";
import Button from "../Button/Button";
import NavBar from "../NavBar/NavBar";

function Header({ setPage }) {
  const [buttonText, setButtonText] = useState("Mon Compte");

  useEffect(() => {
    fetchUserInfo();

    // Add event listener when the component mounts
    window.addEventListener("beforeunload", handleBeforeUnload);

    // Remove event listener when the component unmounts
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  const fetchUserInfo = () => {
    const userToken = localStorage.getItem("usertoken");
    if (!userToken) {
      console.error("Token utilisateur introuvable !");
      return;
    }

    const xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
      if (this.readyState === 4) {
        if (this.status === 200) {
          const responseData = JSON.parse(this.responseText);
          const pseudo = responseData.pseudo;
          console.log("Pseudo de l'utilisateur connecté :", pseudo);
          setButtonText("Bonjour " + pseudo);
        } else {
          console.error(
            "Erreur lors de la récupération des informations de l'utilisateur :",
            this.statusText
          );
          setButtonText("Mon Compte");
        }
      }
    };

    xhr.open("GET", "https://api.cogform.fr/me");
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Authorization", "Bearer " + userToken);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send();
  };

  const handleBeforeUnload = () => {
    // Déconnexion de l'utilisateur et suppression du token
    localStorage.removeItem("usertoken");
  };

  return (
    <div className="App">
      <div className="hautHeader">
        <Title setPage={setPage} />
        <Button
          nom={buttonText}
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
