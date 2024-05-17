import React, { useState, useEffect } from "react";
import "./InfosParc.css";

function InfosParc(props) {
  const [reponse, setReponse] = useState("");
  const [loading, setLoading] = useState(true);

  let requete; // Declare requete variable outside the useEffect hook

  useEffect(() => {
    const fetchData = () => {
      requete = new XMLHttpRequest();

      requete.onreadystatechange = function () {
        if (requete.readyState === 4) {
          if (requete.status === 200) {
            setReponse(requete.responseText);
          } else {
            console.error("Error fetching data:", requete.statusText);
            console.log(this.responseText);
          }
          setLoading(false); // Set loading state to false regardless of success or failure
        }
      };

      requete.open("GET", "https://api.cogform.fr/parc");
      requete.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
      requete.setRequestHeader("Content-Type", "application/json");
      requete.send();
    };

    fetchData();

    // Clean up function
    return () => {
      // Abort the request if the component unmounts before the request is complete
      if (requete) {
        requete.abort();
      }
    };
  }, []); // Empty dependency array ensures useEffect runs only once on mount

  return (
    <div className="Infos">
      <h2> Bienvenue à {reponse.nom}</h2>
      <p>{reponse.description}</p>
    </div>
  );
}

export default InfosParc;
