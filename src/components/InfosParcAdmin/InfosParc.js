import React, { useState, useEffect } from "react";
import "./InfosParc.css";

function InfosParc(props) {
  const [formData, setFormData] = useState({
    nom: "",
    description: "",
  });

  const [message, setMessage] = useState("");

  let uri = "https://api.cogform.fr/parc";
  let dataParc;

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
        dataParc = JSON.parse(xhr.responseText);
        setFormData({
          nom: dataParc.nom,
          description: dataParc.description,
          id: dataParc.id,
        });
      }
    };
    xhr.send();
  };

  const ModifierInfo = ({ nom, description, id }) => {
    var data = JSON.stringify({
      nom,
      description,
      id,
    });
    const userToken = localStorage.getItem("usertoken");

    var xhr = new XMLHttpRequest();
    uri = "https://api.cogform.fr/parc";

    xhr.open("PUT", uri);
    xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader("Authorization", "Bearer " + userToken);

    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          setMessage("Infos modifiées");
        } else {
          console.error("Failed to modify Info. Status: ", xhr.status);
        }
      }
    };
    xhr.send(data);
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
    ModifierInfo({
      ...formData,
    });
  };

  return (
    <form action="#" className="myinfo" onSubmit={handleSubmit}>
      <h2 id="Modifierinfo">Modifier les infos</h2>

      <div className="part">
        <div className="input-fieldModifier">
          <input
            type="text"
            name="nom"
            placeholder="Nom du parc"
            value={formData.nom}
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-fieldModifier">
          <input
            type="text"
            name="description"
            placeholder="Description du parc"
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
      </div>
      <p id="ErrorMessage">{message}</p>
    </form>
  );
}

export default InfosParc;
