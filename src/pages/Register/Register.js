import React, { useState } from "react";
import "./Register.css";
import Button from "../../components/Button/Button";

function Register(props) {
  return (
    <div className="registerdiv">
      <div className="register">
        <div className="wrapper">
          <form action="#">
            <h2>S'inscrire</h2>
            <div className="input-field">
              <input type="text" placeholder="Nom" required />
            </div>
            <div className="input-field">
              <input type="text" placeholder="Prénom" required />
            </div>
            <div className="input-field">
              <input type="text" placeholder="Email" required />
            </div>
            <div className="input-field">
              <input type="password" placeholder="Mot de passe" required />
            </div>
            <div className="input-field">
              <input
                type="password"
                placeholder="Réécrivez votre mot de passe"
                required
              />
            </div>

            <Button type="submit" nom="S'inscrire" />
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
// Finir les messages d'erreur
