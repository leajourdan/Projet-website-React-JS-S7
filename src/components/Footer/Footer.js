import React from "react";
import "./Footer.css"; // Assurez-vous d'avoir un fichier CSS correspondant pour le style du Footer

const Footer = ({ setPage }) => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Plan du Site</h3>
          <ul>
            <li
              onClick={() => {
                setPage("home");
              }}
            >
              Accueil
            </li>
            <li
              onClick={() => {
                setPage("liste_attractions");
              }}
            >
              Attractions
            </li>
            <li
              onClick={() => {
                setPage("Parcours");
              }}
            >
              Parcours
            </li>
            <li
              onClick={() => {
                setPage("billets");
              }}
            >
              Billetterie
            </li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Liens Utiles</h3>
          <ul>
            <li>Politique de Confidentialité</li>
            <li>Conditions d'Utilisation</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Suivez-nous</h3>
          <ul>
            <li>Facebook</li>
            <li>Twitter</li>
            <li>Instagram</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Disney. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;
