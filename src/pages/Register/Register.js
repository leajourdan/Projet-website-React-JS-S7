import React, { useState } from "react";
import "./Register.css";
import Button from "../../components/Button/Button";

function Register({ setPage }) {
  let uri = "https://api.cogform.fr/users";
  const users = document.getElementById("users");
  const handleClick = () => {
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
      sendUser(e.target[0].value, e.target[1].value, e.target[2].value);
    });
  };
  const handleClick2 = () => {
    const getUsers = () => {
      var xhr = new XMLHttpRequest();
      xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
          let userList = JSON.parse(this.responseText);
          displayUsers(userList);
        }
      });

      xhr.open("GET", uri);
      xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
      xhr.setRequestHeader("Content-Type", "application/json");

      xhr.send();
    };

    const displayUsers = (userList) => {
      users.innerHTML = "";

      userList.forEach((usr) => {
        let listItem = document.createElement("p");
        listItem.innerText = `${usr.pseudo}`;
        users.appendChild(listItem);
      });
    };
    getUsers();
  };
  return (
    <div className="registerdiv">
      <div className="register">
        <div className="wrapperRegister">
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
            <Button
              type="submit"
              nom="S'inscrire"
              onClick={handleClick}
              setPage={setPage}
              lien="home"
            />
            <button onClick={handleClick2}>Users</button>
          </form>
          <div id="users"></div>
        </div>
      </div>
    </div>
  );
}

export default Register;
// Finir les messages d'erreur
