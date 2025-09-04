import React, { useEffect, useState } from "react";
import axios from "axios";
import favH from "../../assets/DashboardImg/favH.png";
import carIcon from "../../assets/DashboardImg/Car.png";
import gearStick from "../../assets/DashboardImg/GearStick.png";
import petrolIcon from "../../assets/DashboardImg/Petrol.png";
import carSeat from "../../assets/DashboardImg/CarSeat.png";
import userImg from "../../assets/user.webp";
import map from "../../assets/DashboardImg/map.png";

const Favourite = () => {
  const [favorites, setFavorites] = useState([]);
  const [featuredCar, setFeaturedCar] = useState(null);
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [subtotal, setSubtotal] = useState(0);
  const [selectedTab, setSelectedTab] = useState("Rent");

  const userId = 1;

  useEffect(() => {
    axios
      .get(`http://localhost:8080/favorites/${userId}`)
      .then((res) => setFavorites(res.data))
      .catch((err) => console.error("Error loading favorites", err));
  }, []);

  useEffect(() => {
    calculatePrice();
  }, [pickup, drop, featuredCar]);

  const calculatePrice = () => {
    if (!pickup || !drop || !featuredCar) return;

    const start = new Date(pickup);
    const end = new Date(drop);

    if (end <= start) {
      setSubtotal(0);
      return;
    }

    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const price = Number(featuredCar.carPrice);
    if (isNaN(price)) {
      setSubtotal(0);
      return;
    }

    setSubtotal(price * diffDays);
  };

  const handleBooking = () => {
    if (!featuredCar || !pickup || !drop) return;
    axios
      .post("http://localhost:8080/bookings", {
        carName: featuredCar.carName,
        userLocation: "Avadi, Chennai",
        pickupDatetime: pickup,
        dropDatetime: drop,
        totalPrice: subtotal,
      })
      .then(() => alert("Booking successful!"))
      .catch(() => alert("Booking failed"));
  };

  return (
    <section className="pb-10 px-4 relative">
      <div className="flex justify-between sticky top-0 bg-white z-10 py-4">
        <div>
          <span className="font-lilita font-extrabold text-2xl">
            Your Favourite Cars
          </span>
        </div>
        <div className="flex items-center gap-6 pl-4">
          <button className="flex items-center gap-2">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                clipRule="evenodd"
              />
            </svg>
            <span>
              Your Location <br />
              Avadi, Chennai
            </span>
          </button>
          <div className="w-12 h-12">
            <img src={userImg} alt="User" className="rounded-full" />
          </div>
        </div>
      </div>

      <div className="flex items-start relative gap-6 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-full mx-auto w-[75%]">
          {favorites.length === 0 ? (
            <p className="text-gray-500 italic">No favorites yet.</p>
          ) : (
            favorites.map((car, index) => (
              <div
                key={index}
                onClick={() => {
                  setFeaturedCar(car);
                  setSelectedTab("Rent");
                }}
                className="relative cursor-pointer w-[401px] rounded-2xl shadow-lg p-4 bg-gray-100 hover:scale-105 transition"
              >
                <img
                  src={favH}
                  alt="Favorite"
                  className="w-6 h-6 absolute top-4 right-4"
                />
                <div className="w-full h-[266px] flex justify-center items-center">
                  {car.carImage ? (
                    <img
                      src={`data:image/png;base64,${car.carImage}`}
                      alt={car.carName}
                      className="object-contain w-full h-full"
                    />
                  ) : (
                    <div className="text-gray-400 italic">No image</div>
                  )}
                </div>
                <div className="text-center mt-3">
                  <h3 className="text-xl font-semibold text-blue-800">
                    {car.carName}
                  </h3>
                  <p className="text-orange-500 font-bold">
                    From ${car.carPrice}
                  </p>
                </div>
                <div className="flex justify-around text-sm text-green-800 font-medium border-t pt-2 mt-2">
                  <div className="flex items-center gap-1">
                    <img src={carIcon} className="w-5 h-5" alt="car" />
                    <span>Type</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <img src={gearStick} className="w-5 h-5" alt="gear" />
                    <span>Auto</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <img src={petrolIcon} className="w-5 h-5" alt="fuel" />
                    <span>Fuel</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <img src={carSeat} className="w-5 h-5" alt="seats" />
                    <span>5</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {featuredCar && (
          <div className="hidden lg:block sticky top-20 w-[300px] ml-6 bg-white shadow-lg rounded-lg p-4 h-[600px]">
            <h3 className="text-xl font-bold text-blue-800 mb-4">
              Featured Car
            </h3>
            {featuredCar.carImage && (
              <img
                src={`data:image/png;base64,${featuredCar.carImage}`}
                alt={featuredCar.carName}
                className="w-full h-[200px] object-contain mb-4"
              />
            )}
            <p className="text-gray-700 font-medium mb-2">
              {featuredCar.carName}
            </p>
            <p className="text-orange-500 font-bold mb-4">
              From ${featuredCar.carPrice}
            </p>

            <div className="flex flex-wrap justify-between items-center text-sm text-green-800 font-medium border-t pt-2 gap-2">
              <div className="flex items-center gap-1">
                <img src={carIcon} className="w-5 h-5" alt="" />
                <span>Type</span>
              </div>
              <div className="flex items-center gap-1">
                <img src={gearStick} className="w-5 h-5" alt="" />
                <span>Auto</span>
              </div>
              <div className="flex items-center gap-1">
                <img src={petrolIcon} className="w-5 h-5" alt="" />
                <span>Fuel</span>
              </div>
              <div className="flex items-center gap-1">
                <img src={carSeat} className="w-5 h-5" alt="" />
                <span>5</span>
              </div>
            </div>

            <div className="flex border-b border-gray-300 mb-4 mt-4">
              <button
                className={`px-4 py-2 text-sm font-bold border-b-4 ${
                  selectedTab === "Rent"
                    ? "text-purple-800 border-purple-800"
                    : "text-gray-700 border-transparent"
                }`}
                onClick={() => setSelectedTab("Rent")}
              >
                Rent Details
              </button>
              <button
                className={`px-4 py-2 text-sm font-bold border-b-4 ${
                  selectedTab === "Vehicle"
                    ? "text-purple-800 border-purple-800"
                    : "text-gray-700 border-transparent"
                }`}
                onClick={() => setSelectedTab("Vehicle")}
              >
                Vehicle Info
              </button>
            </div>

            {selectedTab === "Rent" && (
              <div className="mt-4">
                <img className="w-full h-[156px]" src={map} alt="map" />
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Pickup Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    className="w-full border border-gray-300 rounded px-3 py-2 mb-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Drop Date & Time
                  </label>
                  <input
                    type="datetime-local"
                    value={drop}
                    onChange={(e) => setDrop(e.target.value)}
                    className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <p className="text-sm text-gray-700">
                  Sub total : <span className="font-medium">{subtotal}RS</span>
                </p>
                <p className="text-lg font-bold text-gray-800 mt-1">
                  Total Price : <span className="text-black">{subtotal}RS</span>
                </p>
                <button
                  onClick={handleBooking}
                  className="w-full mt-4 px-4 py-2 bg-yellow-400 text-white font-semibold rounded hover:bg-yellow-500 transition"
                >
                  Book now
                </button>
              </div>
            )}
            {selectedTab === "Vehicle" && (
              <div className="mt-4 text-gray-700 text-sm">
                Contact us for detailed specifications.
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Favourite;
