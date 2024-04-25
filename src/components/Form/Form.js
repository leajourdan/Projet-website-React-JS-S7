import React, { useState } from "react";
import "./Form.css";
import Button from "../Button/Button";

function Form(props) {
  return (
    <div className="form">
      <div className="wrapper">
        <form action="#">
          <h2>Se connecter</h2>
          <div className="input-field">
            <input type="text" placeholder="Email" required />
          </div>
          <div className="input-field">
            <input type="password" placeholder="Mot de passe" required />
          </div>
          <div className="forget">
            <label htmlFor="remember">
              <input type="checkbox" id="remember" />
              <p>Se rappeler de moi</p>
            </label>
            <a href="#">Mot de passe oublié ?</a>
          </div>
          <div className="buttonForm">
            <Button type="submit" nom="Se connecter" />
          </div>
          <div className="Register">
            <p>
              Vous n'avez pas de compte ?{" "}
              <a href="src\components\Register\Register.js">S'inscrire</a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Form;
