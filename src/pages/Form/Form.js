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
      var token = response.token;
      localStorage.setItem("usertoken", token);
      console.log(token);
      fetchUserInfo(token);
      // Redirect or update UI to indicate successful login
    } else {
      document.getElementById("ErrorMessage").innerText =
        "Les identifiants renseignés sont erronés !";
      // Display error message to the user
    }
  };

  const fetchUserInfo = (token) => {
    var token = localStorage.getItem("usertoken");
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
    var token = localStorage.getItem("usertoken");
    if (request.status === 200) {
      const xhr = new XMLHttpRequest();
      xhr.open("GET", "https://api.cogform.fr/parcours", true);
      xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
      xhr.setRequestHeader("Content-Type", "application/json");
      xhr.setRequestHeader("Authorization", "Bearer " + token);

      xhr.onreadystatechange = () => {
        if (xhr.readyState === 4 && xhr.status === 200) {
          localStorage.setItem("user_parcours", xhr.response);
          console.log(localStorage.getItem("user_parcours"));
        }
      };
      xhr.send();

      var userInfo = JSON.parse(request.responseText);
      if (userInfo.admin == true) {
        props.setPage("admin");
        localStorage.setItem("ADMIN", userInfo.admin);
      } else {
        localStorage.setItem("ADMIN", userInfo.admin);
        props.setPage("home");
        console.log("Utilisateur connecté en tant que: " + userInfo.pseudo);
      }
      // Handle user info, e.g., redirect to appropriate page based on admin status
    } else {
      console.error("Statut de réponse:", request.status);
      console.error("Réponse:", request.responseText);
      // Handle error response from the server
    }
  };

  return (
    <div className="form">
      <div className="wrapper">
        <button
          className="bouton_retour"
          onClick={(e) => props.setPage("form")}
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

          <button type="submit"  className="seConnecter">Se connecter</button>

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
