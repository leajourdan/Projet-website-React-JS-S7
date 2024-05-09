import React, { useEffect, useState } from "react";
import AttractionCard from "../../components/Attraction/AttractionCard";
import "./Liste_Attraction.css";

function Liste_Attraction({ setPage }) {
const requete = new XMLHttpRequest();
requete.open(
  "GET",
  "https://api.cogform.fr/docs#/attractions/get_attractions_attraction_get"
);
requete.onreadystatechange = function () {
  if (requete.readyState === 4 && requete.status === 200) {
    let response = JSON.parse(requete.responseText);
    console.log(response);
  }
};
requete.send();

  [
    {
      nom: "string",
      description: "string",
      type: 0,
      status: true,
      duree: 0,
      age_minimum: 0,
      date_creation: "2024-05-09",
      image: "string",
      accessibilite: 0,
      commentaires: [],
      id: 0,
      attente: 0,
    },
  ];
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
