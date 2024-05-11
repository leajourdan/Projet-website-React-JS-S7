import React from "react";
import "./Form.css";
import Button from "../../components/Button/Button";

function Form(props) {
  let uri = "https://api.cogform.fr/login";

  const handleSubmit = (e) => {
    e.preventDefault();
    let errorMessage = document.getElementById("ErrorMessage");
    errorMessage.innerText = "";
    const pseudo = e.target[0].value;
    const password = e.target[1].value;
    checkToken(pseudo, password);
  };

  const checkToken = (pseudo, password) => {
    var data = JSON.stringify({
      pseudo: pseudo,
      password: password,
    });

    var xhr = new XMLHttpRequest();
    xhr.addEventListener("readystatechange", function (e) {
      if (this.readyState === 4) {
        let response = JSON.parse(this.responseText);
        if (response.result) {
          localStorage.setItem("usertoken", response.token);
          props.setPage("home");
        } else {
          document.getElementById("ErrorMessage").innerText =
            "Les identifiants renseignés sont erronés !";
        }
      }
    });

    xhr.open("POST", uri);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.send(data);

    const requete = new XMLHttpRequest();
    requete.open(
      "GET",
      "https://api.cogform.fr/docs#/logs/validate_is_admin__token__get"
    );
    requete.onreadystatechange = function () {
      if (requete.readyState === 4 && requete.status === 200) {
        props.setPage("admin");
      }
    };
    requete.send();
  };

  return (
    <div className="form">
      <div className="wrapper">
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
