import React, { useState } from "react";
import "./AttractionCard.css";

function AttractionCard(props) {
  let [visible, setVisible] = useState(false);
  
  let [plus, setPlus]=useState("plus");
   const [details, setDetails] = useState([]);
   let idAtt = props.idAttractions;

  const handleClick = () => {
   
   setVisible(!visible); // Toggle visibility based on count value
    console.log( visible);
   
  };
   const displayAttractionDetails = (userToken) => {
     let requete = new XMLHttpRequest();
     requete.onreadystatechange = function () {
       if (requete.readyState === 4) {
         if (requete.status === 200) {
           let attractionDetails = JSON.parse(requete.responseText);
           setDetails(attractionDetails);
         } else {
           console.error("Error fetching details:", requete.status);
         }
       }
     };
     requete.open("GET", "https://api.cogform.fr/attraction/" + idAtt);
     requete.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
     requete.setRequestHeader("Content-Type", "application/json");
     requete.send();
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
