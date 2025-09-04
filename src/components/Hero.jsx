import React from "react";
import heroImage from "../assets/heroImg.png";

const Hero = () => {
  return (
    <section
      className="h-screen bg-cover bg-center text-black flex items-center justify-center"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="text-center">
        <h1 className="text-6xl text-white font-bold font-['Jockey_One']">
          Welcome to EliteCar
        </h1>
        <ul className="flex flex-row gap-4 items-center justify-center mt-6">
          <li>
            <img src="src\assets\BMW.png" alt="BMW" />
          </li>
          <li>
            <img src="src\assets\Mclaren.png" alt="Mclaren" />
          </li>
          <li>
            <img src="src\assets\Suzuki.png" alt="Suzuki" />
          </li>
          <li>
            <img src="src\assets\KIA.png" alt="KIA" />
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Hero;
