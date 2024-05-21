import React, { useState, useEffect } from "react";
import "./Billets.css";
import Header from "../../components/Header/Header";
import Button from "../../components/Button/Button";

function Billets({ setPage }) {
  const [tarifs, setTarifs] = useState([]);

  useEffect(() => {
    const AfficherTarif = () => {
      const xhr = new XMLHttpRequest();
      const uri = "https://api.cogform.fr/tarif";

      xhr.onreadystatechange = function () {
        if (xhr.readyState === 4) {
          if (xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            setTarifs(data);
          } else {
            console.error("Error fetching tarifs:", xhr.status);
          }
        }
      };

      xhr.open("GET", uri);
      xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
      xhr.setRequestHeader("Content-Type", "application/json");
      xhr.send();
    };

    AfficherTarif();
  }, []);

  return (
    <div className="billets">
      <h2>Tarifs du Parc</h2>
      <div className="tarifs-container">
        {tarifs.map((tarif) => (
          <div key={tarif.id} className="tarif-card">
            <h3>{tarif.nom}</h3>
            <p className="prix">{tarif.prix} €</p>
            <p>{tarif.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Billets;
