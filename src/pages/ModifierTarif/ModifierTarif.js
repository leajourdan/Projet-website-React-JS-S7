import React, { useState, useEffect } from "react";
import "./ModifierTarif.css";

function ModifierTarif({ setPage }) {
  const TarifId = localStorage.getItem("TarifId");
  

  const [formData, setFormData] = useState({
    nom: "",
    prix:"",
    description: "",
  });

  const [message, setMessage] = useState("");

  let uri = "https://api.cogform.fr/tarif";
  let dataTarif;

  useEffect(() => {
    fetchTarifDetails();
  }, []);

  const fetchTarifDetails = () => {
    const userToken = localStorage.getItem("usertoken");

    var xhr = new XMLHttpRequest();
    xhr.open("GET", uri);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");


    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4 && xhr.status === 200) {
        const data = JSON.parse(xhr.responseText);
        data.forEach(element => {
          if (element.id==TarifId){
            dataTarif=element;
          }
        });
        setFormData({
          nom: dataTarif.nom,
          prix: dataTarif.prix,
          description: dataTarif.description,
        });
      }
    };
    xhr.send();
  };

  const ModifierTarif = ({
    nom,
    prix,
    description,
  }) => {
    var data = JSON.stringify({
      nom,
      prix,
      description,
      status: true,
      type: 0,
      id: TarifId,
   
    });
    const userToken = localStorage.getItem("usertoken");

    var xhr = new XMLHttpRequest();
    uri = "https://api.cogform.fr/tarif/";

    xhr.open("PUT", uri + TarifId);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader("Authorization", "Bearer " + userToken);

    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          setMessage("Tarif modifié");
          setTimeout(() => {
            setMessage("");
            setPage("admin");
          }, 2000); // Afficher le message pendant 2 secondes avant de rediriger
        } else {
          console.error("Failed to modify Tarif. Status: ", xhr.status);
          
        }
      }
    };
    xhr.send(data);
  };

  const deleteTarif = () => {
    const userToken = localStorage.getItem("usertoken");

    var xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
      if (this.readyState === 4) {
        if (this.status === 200) {
          console.log("Tarif supprimé");
          setMessage("Tarif supprimé");
          setTimeout(() => {
            setMessage("");
            setPage("admin");
          }, 2000); // Afficher le message pendant 2 secondes avant de rediriger
        } else {
          console.error("Failed to delete Tarif. Status: ", xhr.status);
          console.log("tarif id", TarifId);
        }
      }
    };

    xhr.open("DELETE", uri + TarifId);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader("Authorization", "Bearer " + userToken);

    xhr.send();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    ModifierTarif({
      ...formData,
    });
  };

  return (
    <div className="FormModifier">
      <div className="wrapperModifier">
        <button className="bouton_retour" onClick={(e) => setPage("admin")}>
          <img src="/Images/back.png" alt="back" />
          Retour
        </button>
        <form action="#" className="mytarif" onSubmit={handleSubmit}>
          <h2 id="Modifiertarif">Modifier le tarif</h2>

          <div className="part">
            <div className="input-fieldModifier">
              <label htmlFor="nom">Nom du tarif</label>

              <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-fieldModifier">
              <label htmlFor="prix">Prix en euros</label>

              <input
                type="number"
                name="prix"
                value={formData.prix}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-fieldModifier">
              <label htmlFor="description">Description</label>

              <input
                type="text"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="BoutonsModifier">
            <button type="submit" className="buttonModif">
              Enregistrer les modifications
            </button>
            <button type="button" className="buttonSupp" onClick={deleteTarif}>
              Supprimer
            </button>
          </div>
          <p id="ErrorMessage">{message}</p>
        </form>
      </div>
    </div>
  );
}

export default ModifierTarif;
