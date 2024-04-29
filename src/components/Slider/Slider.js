import React, { useEffect, useState } from "react";
import Slide from "../Slide/Slide";
import "./imgslider.css";

function Slider() {
  const [count, setCount] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prevCount) => (prevCount % 4) + 1); // Increment count cyclically from 1 to 4
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval); // Cleanup the interval on component unmount
  }, []); // Empty dependency array to run effect only once
  console.log(count);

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
            lienImage="./Images/Hotel.jpeg"
            nom="Breakfast"
            lienPage="https://www.youtube.com"
          />
          <Slide
            className="slide"
            lienImage="./Images/Billets.jpeg"
            nom="Billets"
            lienPage="https://www.youtube.com"
          />
          <Slide
            className="slide"
            lienImage="./Images/Horaires.jpeg"
            nom="Horaires"
            lienPage="https://www.youtube.com"
          />
          <Slide
            className="slide"
            lienImage="./Images/Chateau.jpeg"
            nom="Chateau"
            lienPage="https://www.youtube.com"
          />

          <div className="navigation-auto">
            <div className="auto-btn1"></div>
            <div className="auto-btn2"></div>
            <div className="auto-btn3"></div>
            <div className="auto-btn4"></div>
          </div>
        </div>

        <div className="navigation-manual">
          <label htmlForfor="radio1" className="manual-btn"></label>
          <label htmlForfor="radio2" className="manual-btn"></label>
          <label htmlForfor="radio3" className="manual-btn"></label>
          <label htmlForfor="radio4" className="manual-btn"></label>
        </div>
      </div>
    </div>
  );
}

export default Slider;
