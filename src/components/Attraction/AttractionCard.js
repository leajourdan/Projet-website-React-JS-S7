import React, { useState } from "react";
import "./AttractionCard.css";

function AttractionCard(props) {
  return (
    <div className="Attraction">
      <div class="container">
        <div class="card__container">
          <article class="card__article">
            <img src={props.lienImage} alt={props.nom} class="card__img" />

            <div class="card__data">
              <span class="card__description">
                Temps d'attente: {props.tempsReel}
              </span>
              <h2 class="card__title">{props.nom}</h2>
              <a href={props.lienAttraction} class="card__button">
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
