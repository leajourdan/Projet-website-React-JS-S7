import React, { useEffect, useState } from "react";
import AttractionCard from "../../components/Attraction/AttractionCard";
import "./Liste_Attraction.css";

function Liste_Attraction({ setPage }) {
const requete = new XMLHttpRequest();
requete.open("GET", "https://api.cogform.fr/attraction");
requete.onreadystatechange = function () {
  if (requete.readyState === 4 && requete.status === 200) {
    let response = JSON.parse(requete.responseText);
    console.log(response);
  }
};
requete.send();

  
  return (
    <div className="containerAttraction">
      <div className="card">
        <AttractionCard
          lienImage="./Images/D100.jpg"
          nom="Peter Pan's Flight"
          tempsReel="70 min"
          lienAttraction="#"
        />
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
