import React, { useEffect, useState } from "react";
import AttractionCard from "../../components/Attraction/AttractionCard";
import "./Liste_Attraction.css";

function Liste_Attraction({ setPage }) {
  const [attractions, setAttractions] = useState([]);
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
    displayAttractions(); 
  }, []);

  useEffect(() => {
    attractions.forEach((element) => {
      let idAttractions = element.id;
      setIdAtt(idAttractions); 
    });
  }, [attractions]); 

  console.log(idAtt);

  return (
    <div className="containerAttraction">
      <ul>
        {attractions.map((attraction, index) => {
          return (
            <AttractionCard
              key={index}
              nom={attraction.nom}
              image={attraction.image}
              attente={attraction.attente}
              description={attraction.description}
              duree={attraction.duree}
              age_minimum={attraction.age_minimum}
              creation={attraction.date_creation}
              commentaires={attraction.commentaires}
              id={attraction.id}
            />
          );
        })}
      </ul>
    </div>
  );
}
export default Liste_Attraction;
