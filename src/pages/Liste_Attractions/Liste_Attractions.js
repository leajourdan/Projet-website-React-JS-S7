import React, { useEffect, useState } from "react";
import AttractionCard from "../../components/Attraction/AttractionCard";
import "./Liste_Attraction.css";

function Liste_Attraction({ setPage }) {
  const [attractions, setAttractions] = useState([]);
  const [details, setDetails] = useState([]);
  const [idAtt, setIdAtt] = useState([]);
  const [selectedAttractionId, setSelectedAttractionId] = useState(null);

  const displayAttractions = () => {
    let requete = new XMLHttpRequest();
    requete.onreadystatechange = function () {
      if (requete.readyState === 4) {
        if (requete.status === 200) {
          let attractionList = JSON.parse(requete.responseText);
          setAttractions(attractionList);
        } else {
          console.error("Error fetching attractions:", requete.status);
        }
      }
    };

    requete.open("GET", "https://api.cogform.fr/attraction");
    requete.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    requete.setRequestHeader("Content-Type", "application/json");
    requete.send();
  };

  useEffect(() => {
    attractions.forEach((element) => {
      let idAttractions = element.id;
      setIdAtt(idAttractions); // Update idAtt using functional form to ensure you're working with the latest state
    });
  }, [attractions]); // Run this effect whenever attractions state changes

  console.log(idAtt);

  const displayAttractionDetails = (attractionId) => {
    let requete = new XMLHttpRequest();
    requete.onreadystatechange = function () {
      if (requete.readyState === 4) {
        if (requete.status === 200) {
          let attractionDetails = JSON.parse(requete.responseText);
          setDetails(attractionDetails);
          console.log(attractionDetails);
        } else {
          console.error("Error fetching details:", requete.status);
        }
      }
    };
    requete.open("GET", "https://api.cogform.fr/attraction/" + attractionId);
    requete.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    requete.setRequestHeader("Content-Type", "application/json");
    requete.send();
  };
  useEffect(() => {
    if (selectedAttractionId !== null) {
      displayAttractionDetails(selectedAttractionId);
    }
  }, [selectedAttractionId]);

  return (
    <div className="containerAttraction">
      <div className="card">
        <AttractionCard
          lienImage="./Images/D100.jpg"
          nom="Peter Pan's Flight"
          tempsReel="70 min"
          lienAttraction="#"
          idAttractions="01"
        />
        <button onClick={displayAttractions}>Liste des attractions</button>
        <ul>
          {attractions.map((attraction, index) => {
            return (
              <AttractionCard
                key={index}
                nom={attraction.nom}
                
              />
            );
          })}
          {details.map((element, index) => {
            return (
              <p key={index}>
                {element.nom},temps d'attente:
                {element.attente} minutes
              </p>
            );
          })}
        </ul>
      </div>
      <div className="card">
        <AttractionCard
          lienImage="./Images/D100.jpg"
          nom="Big Thunder Mountain"
          tempsReel="70 min"
          lienAttraction="#"
        />
      </div>
      <div className="card">
        <AttractionCard
          lienImage="./Images/D100.jpg"
          nom="It's a small world"
          tempsReel="35 min"
          lienAttraction="#"
        />
      </div>
    </div>
  );
}
export default Liste_Attraction;
