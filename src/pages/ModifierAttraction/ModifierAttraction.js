import React, { useState } from "react";
import "./ModifierAttraction.css";

function ModifierAttraction({ setPage}, idAttractions) {
   idAttractions;
  console.log(idAttractions);
 /*  const [formData, setFormData] = useState({
     nom: "",
     description: "",
     duree: "",
     age_minimum: "",
     image: "",
     commentaires: "",
   });

  const users = document.getElementById("users");
  let uri = "https://api.cogform.fr/attraction/";

  const ModifierAttraction = ({
    nom,
    description,
    duree,
    age_minimum,
    image,
    commentaires,
  }) => {
    var data = JSON.stringify({
      nom,
      description,
      type: 0,
      status: true,
      duree: parseInt(duree, 10),
      age_minimum: parseInt(age_minimum, 10),
      date_creation: "2024-05-14",
      image,
      accessibilite: 0,
      commentaires: commentaires,
      id: 0,
      attente: 0,
    });
    const userToken = localStorage.getItem("usertoken");

    var xhr = new XMLHttpRequest();

    xhr.open("PUT", uri + idAttraction);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader("Authorization", "Bearer " + userToken);

    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          console.log("Attraction modifiée");
          document.getElementById("ErrorMessage").innerText =
            "Attraction modifiée";
        } else {
          console.error("Failed to add attraction. Status: ", xhr.status);
          console.log;
        }
      }
    };
    xhr.send(data); 
  };*/
  return (
    <div className="FormModifier">
      <div className="wrapperModifier">
        <form action="#" className="myattraction" /*onSubmit={handleSubmit}*/>
          <h2 id="ModifierAttraction">Modifier l'attraction</h2>

          <div className="part">
            <div className="input-fieldModifier">
              <input type="text" placeholder="Nom de l'attraction" required />
            </div>
            <div className="input-fieldModifier">
              <input type="text" placeholder="Description" required />
            </div>
            <div className="input-fieldModifier">
              <input type="number" placeholder="Durée en minutes" required />
            </div>
          </div>
          <div className="part">
            <div className="input-fieldModifier">
              <input type="number" placeholder="Age minimum" />
            </div>
            <div className="input-fieldModifier">
              <input type="url" placeholder="Lien de l'image" />
            </div>
            <div className="input-fieldModifier">
              <input type="text" placeholder="Ajouter un commentaire" />
            </div>
          </div>
          <div className="BoutonsModifier">
            <button type="submit" className="buttonModif">
              Enregistrer les modifications
            </button>
            <button type="submit" className="buttonSupp">
              Suppprimer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default ModifierAttraction;
