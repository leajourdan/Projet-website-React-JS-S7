import React, { useState } from "react";
import "./AttractionCard.css";
import Button from "../Button/Button";

function AttractionCard(props) {
  let [visible, setVisible] = useState(false);
  let [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
    setVisible(count % 2 !== 0); // Toggle visibility based on count value
    console.log(count, visible);
  };

  return (
    <div className="Attraction">
      <div className="container">
        <div className="card__container">
          <article className="card__article" onClick={handleClick}>
            <img src={props.lienImage} alt={props.nom} className="card__img" />
            {visible && (
              <div className="Detail">
                <div className="content">
                  <h3>Hello there!</h3>
                  <div className="Modifier">
                    <Button nom="Modifier" />
                  </div>
                  <p>Trust yourself and keep going.</p>
                </div>
              </div>
            )}

            <div className="card__data">
              <span className="card__description">
                Temps d'attente: {props.tempsReel}
              </span>
              <h2 className="card__title">{props.nom}</h2>
              <a href={props.lienAttraction} className="card__button">
                Voir plus
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
export default AttractionCard;
