import React, { useState, useEffect } from "react";
import "./Parcours.css";

const Parcours = () => {
  const [attractions, setAttractions] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("usertoken");
    console.log(token);
    if (token) {
      setIsAuthenticated(true);
      fetchAttractions();
      fetchParcours();
    } else {
      setIsAuthenticated(false);
    }
  }, []);

  const fetchAttractions = () => {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "https://api.cogform.fr/attraction", true);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.onreadystatechange = () => {
      if (xhr.readyState === 4 && xhr.status === 200) {
        const data = JSON.parse(xhr.responseText);
        const formattedData = data.map((attraction) => ({
          id: attraction.id,
          name: attraction.nom,
          image: attraction.image,
          waitTime: attraction.attente,
          minAge: attraction.age_minimum,
          duration: attraction.duree,
          order: 0,
        }));
        setAttractions(formattedData);
      } else if (xhr.readyState === 4) {
        console.error("Erreur lors de la récupération des attractions");
      }
    };
    xhr.send();
  };

  const fetchParcours = () => {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "https://api.cogform.fr/parcours", true);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader(
      "Authorization",
      `Bearer ${localStorage.getItem("usertoken")}`
    );
    xhr.onreadystatechange = () => {
      if (xhr.readyState === 4 && xhr.status === 200) {
        const data = JSON.parse(xhr.responseText);
        setAttractions((prevAttractions) =>
          prevAttractions.map((attraction) => {
            const parcoursItem = data.find(
              (item) => item.attraction.id === attraction.id
            );
            return {
              ...attraction,
              order: parcoursItem ? parcoursItem.order : 0,
            };
          })
        );
      } else if (xhr.readyState === 4) {
        console.error("Erreur lors de la récupération du parcours");
      }
    };
    xhr.send();
  };

  const handleOrderChange = (attractionId, newOrder) => {
    setAttractions((prevAttractions) => {
      const updatedAttractions = prevAttractions.map((attraction) => {
        if (attraction.id === attractionId) {
          return { ...attraction, order: newOrder };
        }
        return attraction;
      });

      const orders = updatedAttractions.map((attraction) => attraction.order);
      const hasDuplicates = orders.some(
        (order, index) => order !== 0 && orders.indexOf(order) !== index
      );

      if (hasDuplicates) {
        setError("Deux attractions ne peuvent pas avoir le même ordre.");
      } else {
        setError("");
      }

      return updatedAttractions;
    });
  };

  const saveParcours = () => {
    const parcoursToSave = attractions.filter(
      (attraction) => attraction.order > 0
    );
    parcoursToSave.sort((a, b) => a.order - b.order);
    const resetXhr = new XMLHttpRequest();
    resetXhr.open("DELETE", "https://api.cogform.fr/parcours/reset", true);
    resetXhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    resetXhr.setRequestHeader("Content-Type", "application/json");
    resetXhr.setRequestHeader(
      "Authorization",
      `Bearer ${localStorage.getItem("usertoken")}`
    );
    resetXhr.onreadystatechange = () => {
      if (resetXhr.readyState === 4) {
        if (resetXhr.status === 200) {
          parcoursToSave.forEach((attraction) => {
            const postXhr = new XMLHttpRequest();
            postXhr.open("POST", "https://api.cogform.fr/parcours", true);
            postXhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
            postXhr.setRequestHeader("Content-Type", "application/json");
            postXhr.setRequestHeader(
              "Authorization",
              `Bearer ${localStorage.getItem("usertoken")}`
            );
            postXhr.onreadystatechange = () => {
              if (postXhr.readyState === 4 && postXhr.status !== 200) {
                console.error(
                  "Erreur lors de l'ajout de l'attraction au parcours"
                );
                setMessage(
                  "Erreur lors de l'ajout de l'attraction au parcours"
                );
              }
            };
            postXhr.send(
              JSON.stringify({
                attraction_id: attraction.id,
                order: attraction.order,
              })
            );
          });
          setMessage("Parcours enregistré avec succès !");
        } else {
          console.error("Erreur lors de la réinitialisation du parcours");
          setMessage("Erreur lors de la réinitialisation du parcours");
        }
      }
    };
    resetXhr.send();
  };

  const deleteParcours = () => {
    try {
      const deleteXhr = new XMLHttpRequest();
      deleteXhr.open("DELETE", "https://api.cogform.fr/parcours/reset", true);
      deleteXhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
      deleteXhr.setRequestHeader("Content-Type", "application/json");
      deleteXhr.setRequestHeader(
        "Authorization",
        `Bearer ${localStorage.getItem("usertoken")}`
      );
      deleteXhr.onreadystatechange = () => {
        if (deleteXhr.readyState === 4) {
          if (deleteXhr.status === 200) {
            setAttractions((prevAttractions) =>
              prevAttractions.map((attraction) => ({ ...attraction, order: 0 }))
            );
            setMessage("Parcours supprimé avec succès !");
          } else {
            console.error("Erreur lors de la suppression du parcours");
            setMessage("Erreur lors de la suppression du parcours.");
          }
        }
      };
      deleteXhr.send();
    } catch (error) {
      console.error("Erreurlors de la suppression du parcours", error);
      setMessage("Erreur lors de la suppression du parcours.");
    }
  };

  const calculateTotalWaitTime = () => {
    return attractions
      .filter((attraction) => attraction.order > 0)
      .reduce((total, attraction) => total + attraction.waitTime, 0);
  };

  const calculateMinAge = () => {
    const ages = attractions
      .filter((attraction) => attraction.order > 0)
      .map((attraction) => attraction.minAge);
    return ages.length > 0 ? Math.max(...ages) : 0;
  };

  const calculateTotalDuration = () => {
    return attractions
      .filter((attraction) => attraction.order > 0)
      .reduce(
        (total, attraction) =>
          total + attraction.waitTime + attraction.duration,
        0
      );
  };

  if (!isAuthenticated) {
    return <div>Vous devez être connecté pour créer votre parcours.</div>;
  }

  return (
    <div className="parcours_container">
      <h1>Configurer votre Parcours</h1>
      <div className="parcours_attractions">
        {attractions.map((attraction) => (
          <div key={attraction.id} className="parcours_attraction">
            <img src={attraction.image} alt={attraction.name} />
            <span>{attraction.name}</span>
            <input
              type="number"
              value={attraction.order}
              onChange={(e) =>
                handleOrderChange(attraction.id, parseInt(e.target.value, 10))
              }
              min="0"
            />
          </div>
        ))}
      </div>
      {error && <div className="error_message">{error}</div>}
      <button onClick={saveParcours}>Enregistrer le Parcours</button>
      <button onClick={deleteParcours}>Supprimer le Parcours</button>
      {message && <div className="message">{message}</div>}

      <div className="parcours_summary">
        <h2 className="parcours_resume_heading">Résumé du Parcours</h2>
        <p className="parcours_resume_item">
          Temps d'attente total :{" "}
          <span className="parcours_resume_value">
            {calculateTotalWaitTime()} minutes
          </span>
        </p>
        <p className="parcours_resume_item">
          Âge minimum requis :{" "}
          <span className="parcours_resume_value">{calculateMinAge()} ans</span>
        </p>
        <p className="parcours_resume_item">
          Durée totale :{" "}
          <span className="parcours_resume_value">
            {calculateTotalDuration()} minutes
          </span>
        </p>
      </div>
    </div>
  );
};

export default Parcours;
