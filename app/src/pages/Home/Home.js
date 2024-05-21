import "./Home.css";
import Slider from "../../components/Slider/Slider";
import InfoParc from "../../components/InfosParcUser/InfoParc";
function Home({ setpage }) {
  return (
    <div className="Home">
      <Slider />
      <div className="Texte">
        <InfoParc />
        
      </div>
      <div className="Horaires">
        <div className="wrapperHoraires">
          <h2> Horaires</h2>
          <p>
            Ouverture: 10h <br />
            Fermeture: 23h
          </p>
          <h3> Heures de Magie en Plus!</h3>
          <p>
            Venez découvrir le parc dès 8h00 pour toujours plus
            d'émerveillement.
          </p>
        </div>
      </div>
      <div className="Texte">
        <h2> Histoire du parc</h2>
        <div className="Chirac">
          <img src="./Images/Chirac.jpg" alt="Chirac" />
          <p>
            Le 12 avril 1992 marquait l’ouverture historique de Disneyland
            Paris, le royaume du rêve et de la Magie qui continue d’émerveiller
            petits et grands depuis 30 ans. 375 millions de visites plus tard,
            et au rythme des innovations et des nouvelles expériences,
            Disneyland Paris a créé des souvenirs inoubliables en chacun de nous
            et s’est hissé à la première place des destinations touristiques en
            Europe. De la signature de la Convention avec les pouvoirs publics
            français en 1987 aux célébrations du 30e anniversaire, en passant
            par l’ouverture du Parc Walt Disney Studios en 2002 ou
            l’inauguration de la gare TGV en 1994, retour sur les dates qui ont
            façonné l’histoire de Disneyland Paris.
          
        
            L’histoire débute un 24 mars 1987 lorsque Jacques Chirac, alors
            Premier ministre, et Michael Eisner, président du conseil
            d’administration de The Walt Disney Company, entérinent la
            construction du complexe touristique Euro Disneyland et
            l’aménagement du secteur IV de Marne-la-Vallée après plusieurs mois
            de négociation. A quelques kilomètres à l’Est de Paris, le terrain
            dévolu à ce qui deviendra ensuite « Euro Disneyland », n’est alors
            constitué que de champs bordés par cinq villages briards. Pourtant,
            sur cette première image aérienne de l’époque, c’est ici-même que
            s’apprête à voir le jour le Parc Disneyland. Ce voyage dans le temps
            retrace la construction puis l’évolution de Disneyland Paris vue
            depuis le ciel.
          </p>
        </div>

        <h2> Plan du parc</h2>
        <img src="./Images/Parc.webp" alt="Plan du parc" />
      </div>
    </div>
  );
}

export default Home;
