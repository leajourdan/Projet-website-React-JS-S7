import React, { useState, useEffect } from "react";
import "./Parcours.css";

const Parcours = () => {
  const [attractions, setAttractions] = useState([]);
  const [isAuthenticated, EstConnecte] = useState(false);
  const [message, setMessage] = useState("");
  const [userParcours, setUserParcours] = useState(
    JSON.parse(localStorage.getItem("user_parcours")) || []
  );

  useEffect(() => {
    const token = localStorage.getItem("usertoken");
    if (token) {
      EstConnecte(true); //On vérifie que l'utilisateur est connecté avant d'afficher les attractions
      AfficherAttractions();
    } else {
      EstConnecte(false);
    }
  }, []);

  const AfficherAttractions = () => {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "https://api.cogform.fr/attraction", true);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.onreadystatechange = () => {
      if (xhr.readyState === 4 && xhr.status === 200) {
        const data = JSON.parse(xhr.responseText);
        setAttractions(data);
      } else if (xhr.readyState === 4) {
        console.error("Erreur lors de la récupération des attractions");
      }
    };
    xhr.send();
  };

  const AjouterAuParcours = (attraction) => {
    const updatedParcours = [
      ...userParcours,
      { attraction, order: userParcours.length + 1 }, //On incrément l'ordre des attractions dans le parcours
    ];
    setUserParcours(updatedParcours);
    localStorage.setItem("user_parcours", JSON.stringify(updatedParcours));

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "https://api.cogform.fr/parcours", true);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader(
      "Authorization",
      `Bearer ${localStorage.getItem("usertoken")}`
    );
    xhr.onreadystatechange = () => {
      if (xhr.readyState === 4 && xhr.status === 200) {
      } else if (xhr.readyState === 4) {
        console.error("Erreur lors de l'ajout de l'attraction au parcours");
      }
    };
    xhr.send(
      JSON.stringify({
        attraction_id: attraction.id,
        order: userParcours.length + 1,
      })
    );
  };

  const EnleverduParcours = (attractionId) => {
    const updatedParcours = userParcours.filter(
      (item) => item.attraction.id !== attractionId
    ); //On crée une variable qui contient toutes les attractions sauf celle que l'on veut supprimer (l'ID est unique et permet donc de discriminer)
    setUserParcours(updatedParcours);
    localStorage.setItem("user_parcours", JSON.stringify(updatedParcours));

    const xhr = new XMLHttpRequest();
    xhr.open("DELETE", "https://api.cogform.fr/parcours/reset", true);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader(
      "Authorization",
      `Bearer ${localStorage.getItem("usertoken")}`
    );
    xhr.onreadystatechange = () => {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          updatedParcours.forEach((item, index) => {
            //Ici on utilise une méthode trop complexe pour rien, on aurait pu utiliser le Delete attraction de l'API mais je ne l'avais pas vu
            const postXhr = new XMLHttpRequest();
            postXhr.open("POST", "https://api.cogform.fr/parcours", true); //Donc on reset le parcours et on ajoute toutes les attractions sauf celle qu'on veut retirer (on l'a stocké précédemment)
            postXhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
            postXhr.setRequestHeader("Content-Type", "application/json");
            postXhr.setRequestHeader(
              "Authorization",
              `Bearer ${localStorage.getItem("usertoken")}`
            );
            postXhr.onreadystatechange = () => {
              if (postXhr.readyState === 4 && postXhr.status === 200) {
              } else if (postXhr.readyState === 4) {
                console.error("Erreur lors de la réinitialisation du parcours");
              }
            };
            postXhr.send(
              JSON.stringify({
                attraction_id: item.attraction.id,
                order: index + 1,
              })
            );
          });
        } else {
          console.error("Erreur lors de la réinitialisation du parcours");
        }
      }
    };
    xhr.send();
  };

  const EstDansParcours = (attractionId) => {
    return userParcours.some((item) => item.attraction.id === attractionId);
  };

  const calculerTempsAttente = () => {
    return userParcours.reduce(
      (total, item) => total + (Number(item.attraction.attente) || 0),
      0
    );
  };

  const calculerDureeTotale = () => {
    // Somme des temps d'attente et des durée des attractions
    return userParcours.reduce(
      (total, item) =>
        total +
        (Number(item.attraction.attente) || 0) +
        (Number(item.attraction.duree) || 0),
      0
    );
  };

  const calculerAgeMinimum = () => {
    //Max des ages minimum
    return userParcours.reduce(
      (max, item) => Math.max(max, Number(item.attraction.age_minimum) || 0),
      0
    );
  };

  if (!isAuthenticated) {
    //On force l'utilisateur à se connecter pour afficher la page parcours
    return (
      <div className="page_vide">
        <p>Vous devez être connecté pour créer votre parcours.</p>
      </div>
    );
  }

  return (
    <div className="parcours_container">
      <h1>Configurer votre Parcours</h1>
      <div className="parcours_attractions">
        {attractions.map((attraction) => (
          <div key={attraction.id} className="parcours_attraction">
            <img src={attraction.image} alt={attraction.nom} />
            <span>{attraction.nom}</span>
            {EstDansParcours(attraction.id) ? (
              <button
                className="ajouter_suppr"
                id="suppr"
                onClick={() => EnleverduParcours(attraction.id)}
              >
                Supprimer du Parcours
              </button>
            ) : (
              <button
                className="ajouter_suppr"
                id="ajouter"
                onClick={() => AjouterAuParcours(attraction)}
              >
                Ajouter au Parcours
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="parcours_summary">
        <h3>Résumé du Parcours</h3>
        <p>Temps d'attente total : {calculerTempsAttente()} minutes</p>
        <p>Durée totale : {calculerDureeTotale()} minutes</p>
        <p>Âge minimum requis : {calculerAgeMinimum()} ans</p>
      </div>
    </div>
  );
};

export default Parcours;
