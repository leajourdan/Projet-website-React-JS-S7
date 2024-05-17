import React, { useState } from "react";
import "./ModifierAttraction.css";

function ModifierAttraction({ setPage }) {
  return (
    <div className="wrapperAdminForm">
      <form action="#" className="myattraction" /*onSubmit={handleSubmit}*/>
        <div className="parent">
          <h2 id="ModifierAttraction">Modifier l'attraction</h2>

          <div className="part">
            <div className="input-fieldAdmin">
              <input type="text" placeholder="Nom de l'attraction" required />
            </div>
            <div className="input-fieldAdmin">
              <input type="text" placeholder="Description" required />
            </div>
            <div className="input-fieldAdmin">
              <input type="number" placeholder="Durée en minutes" required />
            </div>
          </div>
          <div className="part">
            <div className="input-fieldAdmin">
              <input type="number" placeholder="Age minimum" />
            </div>
            <div className="input-fieldAdmin">
              <input type="url" placeholder="Lien de l'image" />
            </div>
            <div className="input-fieldAdmin">
              <input type="text" placeholder="Ajouter un commentaire" />
            </div>
            <div className="input-fieldAdmin">
              <input type="number" placeholder="Temps d'attente" required />
            </div>
          </div>

          <button type="submit" className="buttonModif">
            Enregistrer les modifications
          </button>
          <button type="submit" className="buttonSupp">
            Suppprimer
          </button>
        </div>
      </form>
    </div>
  );
}
export default ModifierAttraction;
