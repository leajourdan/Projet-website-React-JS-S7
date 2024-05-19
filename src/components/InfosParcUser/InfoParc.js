import React, { useState, useEffect } from "react";
import "./InfoParc.css";

function InfoParc(props){
      const [info, setInfo] = useState([]);

      useEffect(() => {
        const fetchInfo = () => {
          const xhr = new XMLHttpRequest();
          const uri = "https://api.cogform.fr/parc";

          xhr.onreadystatechange = function () {
            if (xhr.readyState === 4) {
              if (xhr.status === 200) {
                const data = JSON.parse(xhr.responseText);
                setInfo(data);
              } else {
                console.error("Error fetching infos:", xhr.status);
              }
            }
          };

          xhr.open("GET", uri);
          xhr.setRequestHeader("X-API-Key", "EqzZSuGeyMziQ_hMtnmC");
          xhr.setRequestHeader("Content-Type", "application/json");
          xhr.send();
        };

        fetchInfo();
      }, []);
      return(
        <div className="InfosParc">
            <div className="Name">
                <h2 id="Bienvenue"> Bienvenue à {info.nom}</h2> 
                <p className="Texte">{info.description}</p>
                
                

            </div>

        </div>
      );
}
export default InfoParc;