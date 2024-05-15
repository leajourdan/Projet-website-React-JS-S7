import React, { useState } from "react";
import "./AttractionCard.css";

function AttractionCard(props) {
  let [visible, setVisible] = useState(false);
  


  const handleClick = () => {
   
   setVisible(!visible); // Toggle visibility based on count value
    console.log( visible);
   
  };
  

  return (
    <div className="container">
      <article className="card_article">
        <img src={props.lienImage} alt={props.nom} className="card_img" />

        <div className="card_data">
          <span className="card_description">
            Temps d'attente: {props.tempsReel}
          </span>
          <h2 className="card_title">{props.nom}</h2>
          <a onClick={handleClick} className="card_button">
            Voir {visible ? "moins" : "plus"}
          </a>
        </div>
      </article>
      {visible ? (
        <div className="Detail">
          <div className="content">
            <h3>Hello there!</h3>
            <p>{attractionDetails}</p>
          </div>
        </div>
      ) : (
        ""
      )}
    </div>
  );
}
export default AttractionCard;
