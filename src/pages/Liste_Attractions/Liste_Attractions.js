import React, { useEffect, useState } from "react";
import AttractionCard from "../../components/Attraction/AttractionCard";
import "./Liste_Attraction.css";

function Liste_Attraction({ setPage }) {
    const [attractions, setAttractions] = useState([]);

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
          {attractions.map((attraction, index) => (
            <button
             
              key={index}
              
            >
              {attraction.nom}
            </button>
          ))}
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
