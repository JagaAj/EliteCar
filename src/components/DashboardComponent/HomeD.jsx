import React, { useState } from "react";
import heroPic from "../../assets/DashboardImg/heroPic.png";
import redcoupe from "../../assets/DashboardImg/redcoupe.png";
import bluecar from "../../assets/DashboardImg/bluecar.png";
import cardPic from "../../assets/DashboardImg/cardPic.png";
import { useNavigate } from "react-router-dom";

const HomeD = () => {
  const [location, setLocation] = useState("");
  const navigate = useNavigate();
  const handleBookNow = () => {
    navigate("/dashboard", { state: { section: "Traffic" } }); // or "Cars", depending on your label
  };

  const handleLocationClick = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const response = await fetch(
              `https://api.opencagedata.com/geocode/v1/json?q=${latitude}+${longitude}&key=aab61f678b8f436fbd3491893e1d46b0`
            );
            const data = await response.json();

            if (data.results && data.results.length > 0) {
              const components = data.results[0].components;

              const district =
                components.city ||
                components.town ||
                components.village ||
                components.suburb ||
                components.county ||
                "Unknown District";

              const state = components.state || "Unknown State";
              const country = components.country || "Unknown Country";

              setLocation(`${district}, ${state}, ${country}`);
            } else {
              setLocation("Unknown location");
            }
          } catch (error) {
            console.error("Geocoding error:", error);
            setLocation("Error fetching location");
          }
        },
        (error) => {
          console.error("Geolocation error:", error);
          setLocation("Location access denied");
        }
      );
    } else {
      setLocation("Geolocation not supported");
    }
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="pb-12 px-4 md:px-8">
        <div className="flex justify-between text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800">
            Elite<span className="text-black">Car</span>
            <span className="text-sm font-normal">Rental</span>
          </h1>
          <div className="flex items-center gap-6 pl-4">
            <button
              className="flex items-center gap-2"
              onClick={handleLocationClick}
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path
                  fillRule="evenodd"
                  d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                  clipRule="evenodd"
                />
              </svg>
              <span>
                Your Location
                <br />
                {location}
              </span>
            </button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-12">
          {/* Left Content */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-blue-900 leading-tight">
              Explore the freedom <br />
              of car rental with <span className="text-orange-500">Drive</span>
            </h1>
            <div className="mt-14 flex flex-wrap  gap-4">
              <button className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-semibold py-2 px-6 rounded-md shadow-md">
                Get your car today
              </button>
            </div>
          </div>

          <div className="relative w-fit">
            <div className="absolute -top-4 -left-4 w-[420px] h-[220px] bg-gradient-to-bl from-[#e6a43b] to-[#e5a43d]/10 rounded-[30px] z-0"></div>
            <img
              src={heroPic}
              alt="Hero Car"
              className="relative w-[400px] object-contain z-10"
            />
          </div>
        </div>
      </section>

      {/* Best Deals Section */}
      <section className="bg-white py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-900 mb-12">
            Best deals out there
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-blue-900 text-white rounded-2xl shadow-xl p-6 flex flex-col items-center">
              <img
                src={redcoupe}
                alt="Ford Fiesta"
                className="w-40 h-24 object-contain mb-4"
              />
              <h3 className="text-xl font-semibold">Ford Fiesta</h3>
              <p className="text-yellow-400 font-bold mt-2 text-lg">From $20</p>
              <button
                className="mt-4 bg-yellow-400 text-blue-900 font-semibold py-2 px-6 rounded-md shadow-md"
                onClick={handleBookNow}
              >
                Book now
              </button>
            </div>

            {/* Card 2 */}
            <div className="bg-blue-900 text-white rounded-2xl shadow-xl p-6 flex flex-col items-center">
              <img
                src={bluecar}
                alt="BMW M2"
                className="w-40 h-24 object-contain mb-4"
              />
              <h3 className="text-xl font-semibold">Bmw M2</h3>
              <p className="text-yellow-400 font-bold mt-2 text-lg">
                From $120
              </p>
              <button
                className="mt-4 bg-yellow-400 text-blue-900 font-semibold py-2 px-6 rounded-md shadow-md"
                onClick={handleBookNow}
              >
                Book now
              </button>
            </div>

            {/* Card 3 */}
            <div className="bg-blue-900 text-white rounded-2xl shadow-xl p-6 flex flex-col items-center">
              <img
                src={cardPic}
                alt="Camaro SS"
                className="w-40 h-24 object-contain mb-4"
              />
              <h3 className="text-xl font-semibold">Camaro SS</h3>
              <p className="text-yellow-400 font-bold mt-2 text-lg">
                From $120
              </p>
              <button
                className="mt-4 bg-yellow-400 text-blue-900 font-semibold py-2 px-6 rounded-md shadow-md"
                onClick={handleBookNow}
              >
                Book now
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeD;
