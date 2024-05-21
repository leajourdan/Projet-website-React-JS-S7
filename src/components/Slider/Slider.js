import React, { useEffect, useState } from "react";
import Slide from "../Slide/Slide";
import "./imgslider.css";

function Slider() {
  const [count, setCount] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prevCount) => (prevCount % 4) + 1); // Incremente le count de 1 à 4
    }, 4000); // Change de slide toutes les 3 secondes

    return () => clearInterval(interval); // Clean de l'intervalle
  }, []); // crochets vide pour run le useEffect 1 seule fois

  return (
    <div className="sliderdiv">
      <div className="slider">
        <div className="slides">
          <input
            type="radio"
            name="radio-btn"
            id="radio1"
            checked={count == 1}
            onChange={() => setCount(1)}
          />
          <input
            type="radio"
            name="radio-btn"
            id="radio2"
            checked={count == 2}
            onChange={() => setCount(2)}
          />
          <input
            type="radio"
            name="radio-btn"
            id="radio3"
            checked={count == 3}
            onChange={() => setCount(3)}
          />
          <input
            type="radio"
            name="radio-btn"
            id="radio4"
            checked={count == 4}
            onChange={() => setCount(4)}
          />

          <Slide
            className="slide first"
            lienImage="./Images/Hotel.jpg"
            nom="Réserver un hôtel"
            lienPage="https://www.youtube.com/watch?v=dQw4w9WgXcQ&pp=ygUXbmV2ZXIgZ29ubmEgZ2l2ZSB5b3UgdXA%3D"
          />
          <Slide
            className="slide"
            lienImage="./Images/Billets.jpg"
            nom="Billets"
            lienPage="https://www.youtube.com/watch?v=dQw4w9WgXcQ&pp=ygUXbmV2ZXIgZ29ubmEgZ2l2ZSB5b3UgdXA%3D"
          />
          <Slide
            className="slide"
            lienImage="./Images/Parcours.jpg"
            nom="Personnaliser son parcours"
            lienPage="https://www.youtube.com/watch?v=dQw4w9WgXcQ&pp=ygUXbmV2ZXIgZ29ubmEgZ2l2ZSB5b3UgdXA%3D"
          />
          <Slide
            className="slide"
            lienImage="./Images/Spectacles.jpg"
            nom="Spectacles"
            lienPage="https://www.youtube.com/watch?v=dQw4w9WgXcQ&pp=ygUXbmV2ZXIgZ29ubmEgZ2l2ZSB5b3UgdXA%3D"
          />

          <div className="navigation-auto">
            <div className="auto-btn1"></div>
            <div className="auto-btn2"></div>
            <div className="auto-btn3"></div>
            <div className="auto-btn4"></div>
          </div>
        </div>

        <div className="navigation-manual">
          <label htmlFor="radio1" className="manual-btn"></label>
          <label htmlFor="radio2" className="manual-btn"></label>
          <label htmlFor="radio3" className="manual-btn"></label>
          <label htmlFor="radio4" className="manual-btn"></label>
        </div>
      </div>
    </div>
  );
}

export default Slider;
