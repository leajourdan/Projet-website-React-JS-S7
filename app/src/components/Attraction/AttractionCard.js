import React, { useState } from "react";
import "./AttractionCard.css";

function AttractionCard(props) {
  let [visible, setVisible] = useState(false);
  const [comment, setComment] = useState(""); // State pour stocker le commentaire
  const [note, setNote] = useState(0);
  const [pseudoComm, setPseudoComm]=useState("");

  const userToken = localStorage.getItem("usertoken");

  const handleClick = () => {
    setVisible(!visible); // inverse l'etat de visible
    console.log(visible);
  };

  

  const postComment = (e) => {
    e.preventDefault(); 
    setPseudoComm(localStorage.getItem("pseudo"));

    // Construction des données du commentaire
    const commentData = JSON.stringify({
      commentaire: comment,
      note: note,
    });
    // Envoi de la requête POST
    const xhr = new XMLHttpRequest();
    xhr.addEventListener("readystatechange", function (e) {
      if (this.readyState === 4) {
        //Si l'etat est à 4 (terminé)....
        console.log("Comment posted:", this.responseText);
        if (xhr.status !== 200) {
          // ... et si elle n'aboutit pas:
          document.getElementById("ErrorMessage").innerText =
            "Connectez-vous pour ajouter un commentaire";
        } else {
          props.updateAttractions();
        } // Mise à jour de la liste des attractions
      }
    });
    xhr.open(
      "POST",
      "https://api.cogform.fr/attraction/" + props.id + "/commentaire"
    );
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader("Authorization", "Bearer " + userToken);

    xhr.send(commentData);
    setComment("");
    setNote(0);
  };

  return (
    <div className="container">
      <article className="card_article">
        <img src={props.image} alt={props.nom} className="card_img" />

        <div className="card_data">
          <span className="card_description">
            Temps d'attente: {props.attente} min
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
            <h3>{props.nom}</h3>
            <div className="warning">
              <div>
                <img src="./Images/clock.png" alt="icône de chronomètre" />
                <p>Durée: {props.duree} minutes</p>
              </div>
              <div>
                <img src="./Images/alert.png" alt="panneau d'alerte" />
                <p>Age minimum: {props.age_minimum} ans </p>
              </div>
            </div>
            <div className="description">
              <h4>Description:</h4>
              <p>{props.description} </p>
              <p className="creation">Date de création: {props.creation}</p>
            </div>
            <hr></hr>
            <h4>Commentaires</h4>
            <p id="ErrorMessage"></p>

            <div className="commentaireSection">
              <ul>{props.commentaires}</ul>
              <form className="ajoutCommentaire" onSubmit={postComment}>
                <input
                  className="input-field"
                  type="text"
                  placeholder="Ajouter un commentaire"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
                <label htmlFor="note">Note:</label>

                <input
                  className="input-field"
                  type="number"
                  value={note}
                  min="0"
                  max="5"
                  onChange={(e) => setNote(e.target.value)}
                />
                <button type="submit">Publier</button>
              </form>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
    </div>
  );
}
export default AttractionCard;
