import React, { useEffect, useState } from "react";
import AttractionCard from "../../components/Attraction/AttractionCard";
import "./Liste_Attraction.css";

function Liste_Attraction(props){
    return (
      <div className="container">
        <AttractionCard
          lienImage="./Images/D100.jpg"
          nom="Peter Pan's Flight"
          tempsReel="70 min"
          lienAttraction="#"
        />

        <AttractionCard
          lienImage="./Images/D100.jpg"
          nom="Big Thunder Mountain"
          tempsReel="70 min"
          lienAttraction="#"
        />

        <AttractionCard
          lienImage="./Images/D100.jpg"
          nom="It's a small world"
          tempsReel="35 min"
          lienAttraction="#"
        />
      </div>
    );


}
export default Liste_Attraction;