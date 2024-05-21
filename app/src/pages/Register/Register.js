import React, { useState } from "react";
import "./Register.css";

function Register(props) {
  let uri = "https://api.cogform.fr/users";
  const users = document.getElementById("users");
  const GérerEnvoi = () => {
    const sendUser = (pseudo, mail, password) => {
      var data = JSON.stringify({
        pseudo: pseudo,
        mail: mail,
        password: password,
      });

      var xhr = new XMLHttpRequest();
      xhr.open("POST", uri);
      xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
      xhr.setRequestHeader("Content-Type", "application/json");
      xhr.send(data);
    };
    const form = document.getElementById("myform");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      sendUser(e.target[0].value, e.target[1].value, e.target[2].value); //On récupère les champs du formulaire pour les envoyer à l'API
      props.setPage("form");
    });
  };

  return (
    <div className="registerdiv">
      <div className="register">
        <div className="wrapperRegister">
          <button
            className="bouton_retour"
            onClick={(e) => props.setPage("form")}
          >
            <img src="/Images/back.png" alt="back" />
            Retour
          </button>
          <form action="#" id="myform">
            <h2>S'inscrire</h2>
            <div className="input-field">
              <input type="text" placeholder="Pseudo" required />
            </div>
            <div className="input-field">
              <input type="text" placeholder="Email" required />
            </div>
            <div className="input-field">
              <input type="password" placeholder="Mot de passe" required />
            </div>
            <button type="submit" onClick={GérerEnvoi}>
              S'inscrire
            </button>
          </form>
          <div id="users"></div>
        </div>
      </div>
    </div>
  );
}

export default Register;
