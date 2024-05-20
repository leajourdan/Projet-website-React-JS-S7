import React, { useEffect, useState } from "react";
import AttractionCard from "../../components/Attraction/AttractionCard";
import "./Liste_Attraction.css";

function Liste_Attraction({ setPage }) {
  const [attractions, setAttractions] = useState([]);
  const [message, setMessage] = useState("");
  const [isAdmin, setIsAdmin] = useState(false); // Etat pour vérifier si l'utilisateur est admin
  const [pseudo, setPseudo] = useState("");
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

  useEffect(() => {
    displayAttractions();
    checkIfAdmin();
    // Vérifier si l'utilisateur est un admin
  }, []);

  const checkIfAdmin = () => {
    const userRole = localStorage.getItem("isAdmin");
    setIsAdmin(userRole);
  };

  const deleteComment = (commentId) => {
    const userToken = localStorage.getItem("usertoken");

    var xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
      if (this.readyState === 4) {
        if (this.status === 200) {
          console.log("Commentaire supprimé");
          setMessage("Commentaire supprimé");
          displayAttractions(); // Refresh attractions pour update les comments
        } else {
          console.error("Failed to delete comment. Status: ", xhr.status);
        }
      }
    };

    xhr.open("DELETE", "https://api.cogform.fr/commentaire/" + commentId);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader("Authorization", "Bearer " + userToken);

    xhr.send();
  };

  const identifyUser = (userId) => {
    let requete = new XMLHttpRequest();
    requete.onreadystatechange = function () {
      if (requete.readyState === 4) {
        if (requete.status === 200) {
          let Reponse = JSON.parse(requete.responseText);
          setPseudo(Reponse.pseudo);
        } else {
          console.error("Error fetching pseudo:", requete.status);
        }
      }
    };

    requete.open("GET", "https://api.cogform.fr/users/" + userId);
    requete.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    requete.setRequestHeader("Content-Type", "application/json");
    requete.send();
  };

  return (
    <div className="containerAttraction">
      <ul>
        {attractions.map((attraction, index) => {
          return (
            <AttractionCard
              key={index}
              nom={attraction.nom}
              image={attraction.image}
              attente={attraction.attente}
              description={attraction.description}
              duree={attraction.duree}
              age_minimum={attraction.age_minimum}
              creation={attraction.date_creation}
              commentaires={
                <ul>
                  {attraction.commentaires.map((e, index) => {
                    /* useEffect(() => {
                    identifyUser(e.user_id);
                     }, []);*/
                    return (
                      <li key={index}>
                        <div className="comm">
                          <div className="corpsComm">
                            <div>
                              {pseudo} a écrit: {e.commentaire}
                            </div>
                            <span></span>
                            <div>- Note: {e.note}/5 </div>
                            <br></br>
                          </div>
                          <div className="boutonSuppComm">
                            {isAdmin && (
                              <button
                                className="buttonSupp"
                                onClick={() => deleteComment(e.id)}
                              >
                                Supprimer
                              </button>
                            )}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              }
              id={attraction.id}
              updateAttractions={displayAttractions}
            />
          );
        })}
      </ul>
      {message && <p>{message}</p>}
    </div>
  );
}

export default Liste_Attraction;
