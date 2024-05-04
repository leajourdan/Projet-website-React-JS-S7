import React from "react";
import "./Form.css";
import Button from "../../components/Button/Button";

function Form(props) {
  let uri = "https://api.cogform.fr/login";

  const handleSubmit = (e) => {
    e.preventDefault();
    let errorMessage = document.getElementById("errorMessage");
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
          document.getElementById("errorMessage").innerText =
            "Les identifiants renseignés sont erronés !";
        }
      }
    });

    xhr.open("POST", uri);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.send(data);
  };

  return (
    <div className="form">
      <div className="wrapper">
        <form action="#" className="myform" onSubmit={handleSubmit}>
          <h2>Se connecter</h2>
          <p id="errorMessage"></p>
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
