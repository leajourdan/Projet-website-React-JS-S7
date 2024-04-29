import React, { useEffect, useState } from "react";
import AttractionCard from "../../components/Attraction/AttractionCard";
import "./Liste_Attraction.css";

function Liste_Attraction({ setPage }) {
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
