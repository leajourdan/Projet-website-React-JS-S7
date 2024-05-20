import React from "react";
import "./Form.css";

function Form(props) {
  const uri = "https://api.cogform.fr/login";

  const handleSubmit = (e) => {
    e.preventDefault();
    const pseudo = e.target[0].value;
    const password = e.target[1].value;
    login(pseudo, password);
  };

  const login = (pseudo, password) => {
    const data = JSON.stringify({
      pseudo: pseudo,
      password: password,
    });

    const xhr = new XMLHttpRequest();
    xhr.addEventListener("readystatechange", function (e) {
      if (this.readyState === 4) {
        handleLoginResponse(JSON.parse(this.responseText));
      }
    });

    xhr.open("POST", uri);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send(data);
  };

  const handleLoginResponse = (response) => {
    if (response.result) {
      const token = response.token;
      localStorage.setItem("usertoken", token);
      console.log(token);
      fetchUserInfo(token);
      const status= response.admin;
      localStorage.setItem("isAdmin", status);
      console.log(status);
      const pseudo=response.pseudo;
      localStorage.setItem("pseudo",pseudo);
      console.log(pseudo);
    } else {
      document.getElementById("ErrorMessage").innerText =
        "Les identifiants renseignés sont erronés !";
    }
  };

  const fetchUserInfo = (token) => {
    const request = new XMLHttpRequest();
    request.onreadystatechange = function () {
      if (request.readyState === 4) {
        handleUserInfoResponse(request);
      }
    };
    request.open("GET", "https://api.cogform.fr/me");
    request.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    request.setRequestHeader("Authorization", "Bearer " + token);
    request.setRequestHeader("Content-Type", "application/json");
    request.send();
  };

  const handleUserInfoResponse = (request) => {
    if (request.status === 200) {
      const userInfo = JSON.parse(request.responseText);
      const status = userInfo.admin;
      localStorage.setItem("isAdmin", status);
      console.log(status);
      const pseudo = userInfo.pseudo;
      localStorage.setItem("pseudo", pseudo);
      console.log(pseudo);

      if (userInfo.admin == true) {
        props.setPage("admin");
      } else {
        props.setPage("home");
        console.log("Utilisateur connecté en tant que: "+userInfo.pseudo)
      }
    } else {
      console.error("Statut de réponse:", request.status);
      console.error("Réponse:", request.responseText);
    }
  };
  

  return (
    <div className="form">
      <div className="wrapper">
        <button
          className="bouton_retour"
          onClick={(e) => props.setPage("home")}
        >
          <img src="/Images/back.png" alt="back" />
          Retour
        </button>
        <form action="#" className="myform" onSubmit={handleSubmit}>
          <h2>Se connecter</h2>
          <p id="ErrorMessage"></p>
          <div className="input-field">
            <input type="text" placeholder="Pseudo" required />
          </div>
          <div className="input-field">
            <input type="password" placeholder="Mot de passe" required />
          </div>

          <button type="submit">Se connecter</button>

          <div className="registerForm">
            <p>Vous n'avez pas de compte?</p>
            <p className="sinscrire" onClick={(e) => props.setPage("register")}>
              S'inscrire
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Form;
