import React, { useState, useEffect } from "react";
import axios from "axios";
import fav from "../../assets/DashboardImg/fav.png";
import favH from "../../assets/DashboardImg/favH.png";
import userImg from "../../assets/user.webp";
import carIcon from "../../assets/DashboardImg/Car.png";
import gearStick from "../../assets/DashboardImg/GearStick.png";
import petrolIcon from "../../assets/DashboardImg/Petrol.png";
import carSeat from "../../assets/DashboardImg/CarSeat.png";
import map from "../../assets/DashboardImg/map.png";

const CarCollection = () => {
  const [cars, setCars] = useState([]);
  const [favorites, setFavorites] = useState({});
  const [selectedTab, setSelectedTab] = useState("Rent");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [featuredCar, setFeaturedCar] = useState(null);
  const [subtotal, setSubtotal] = useState(0);
  const [searchKeyword, setSearchKeyword] = useState("");
  const handleSearch = (keyword) => {
    if (!keyword) {
      // If empty, fetch all cars
      axios
        .get("http://localhost:8080/products")
        .then((response) => {
          setCars(response.data);
        })
        .catch((error) => {
          console.error("Error fetching products:", error);
        });
      return;
    }

    axios
      .get(`http://localhost:8080/products/search`, {
        params: { keyword },
      })
      .then((response) => {
        setCars(response.data);
      })
      .catch((error) => {
        console.error("Search failed:", error);
      });
  };

  const handleBooking = () => {
    if (!featuredCar || !pickup || !drop) return;

    axios
      .post("http://localhost:8080/bookings", {
        carName: featuredCar.name,
        userLocation: "Avadi, Chennai", // replace with dynamic location if needed
        pickupDatetime: pickup,
        dropDatetime: drop,
        totalPrice: subtotal,
      })
      .then((response) => {
        alert("Booking successful!");
      })
      .catch((error) => {
        console.error("Booking failed:", error);
        alert("Booking failed");
      });
  };

  const userId = 1; // Replace with real user ID
  const toggleFavorite = (car, index) => {
    const isFav = favorites[index];

    if (isFav) {
      // Remove from DB
      axios.delete("http://localhost:8080/favorites", {
        params: {
          userId: userId,
          carName: car.name,
        },
      });
    } else {
      // Add to DB
      axios.post("http://localhost:8080/favorites", {
        userId: userId,
        carName: car.name,
        carImage: `data:${car.imageType};base64,${car.imageData}`,
        carPrice: car.price,
      });
    }

    setFavorites((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  useEffect(() => {
    axios
      .get("http://localhost:8080/products")
      .then((response) => {
        setCars(response.data);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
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
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // full days

    const price = featuredCar.price * diffDays;
    setSubtotal(price);
  };

  return (
    <section className="relative">
      {/* Top Bar */}
      <div className="flex justify-between sticky top-0 bg-white z-10 py-4">
        <div>
          <span className="font-lilita font-extrabold text-2xl items-center">
            Select your Favorite car
          </span>
        </div>
        <div className="flex items-center ml-auto space-x-4">
          <label htmlFor="search" className="text-gray-700">
            Search
          </label>
          <input
            type="text"
            id="search"
            value={searchKeyword}
            onChange={(e) => {
              const value = e.target.value;
              setSearchKeyword(value);
              handleSearch(value); // Call search logic as the user types
            }}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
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
              Your Location
              <br />
              Avadi, Chennai
            </span>
          </button>
          <div className="w-12 h-12">
            <img
              src={userImg}
              alt="User"
              className="w-full h-full rounded-full"
            />
          </div>
        </div>
      </div>

      {/* Main Section */}
      <div className="flex items-start relative">
        {/* Car Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-full mx-auto">
          {cars.map((car, index) => (
            <div
              key={index}
              onClick={() => setFeaturedCar(car)}
              className="cursor-pointer relative w-[401px] rounded-2xl shadow-lg p-4 transform bg-gray-100 hover:scale-105 transition-transform duration-300"
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(car, index);
                }}
                className="absolute top-4 right-4 z-10"
              >
                <img
                  src={favorites[index] ? favH : fav}
                  alt="favorite"
                  className="w-6 h-6"
                />
              </button>

              {/* Rating & Availability */}
              <div className="flex gap-4 absolute top-10 left-6 z-10">
                <div className="inline-flex items-center bg-white rounded-md px-3 py-1 shadow-md text-sm font-medium">
                  <span className="text-yellow-400 text-lg mr-1">⭐</span>
                  <span className="text-gray-900 font-semibold">
                    {car.rating || "0.0"}
                  </span>
                  <span className="text-gray-500 ml-1">
                    ({car.reviews || "0"})
                  </span>
                </div>
                <span className="inline-block bg-gray-300 px-3 py-2 rounded text-green-600 text-sm font-medium">
                  {car.availability || "Available now"}
                </span>
              </div>

              {car.imageData && (
                <div className="relative z-0">
                  <img
                    src={`data:${car.imageType};base64,${car.imageData}`}
                    alt={car.name}
                    className="w-[400px] h-[266px] object-contain"
                  />
                </div>
              )}

              {/* Car Info */}
              <div className="flex flex-wrap justify-between items-center text-sm text-green-800 font-medium border-t pt-2 gap-2">
                <div className="flex items-center gap-1">
                  <img src={carIcon} className="w-5 h-5" alt="car" />
                  <span>{car.category}</span>
                </div>
                <div className="flex items-center gap-1">
                  <img src={gearStick} className="w-5 h-5" alt="gear" />
                  <span>{car.transmission}</span>
                </div>
                <div className="flex items-center gap-1">
                  <img src={petrolIcon} className="w-5 h-5" alt="fuel" />
                  <span>{car.fuel}</span>
                </div>
                <div className="flex items-center gap-1">
                  <img src={carSeat} className="w-5 h-5" alt="seats" />
                  <span>{car.capacity}</span>
                </div>
              </div>

              {/* Name + Price */}
              <div className="flex justify-between text-center items-center mt-2">
                <div className="flex flex-col">
                  <h3 className="text-xl font-semibold text-blue-800">
                    {car.name}
                  </h3>
                  <p className="text-orange-500 font-bold">From ${car.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Sidebar */}
        <div className="hidden lg:block sticky top-20 w-[300px] ml-6 bg-white shadow-lg rounded-lg p-4 h-[600px]">
          <h3 className="text-xl font-bold text-blue-800 mb-4">Featured Car</h3>

          {!featuredCar ? (
            <p className="text-gray-500 italic text-sm">
              Click a car card to view it here.
            </p>
          ) : (
            <>
              {featuredCar.imageData && (
                <img
                  src={`data:${featuredCar.imageType};base64,${featuredCar.imageData}`}
                  alt={featuredCar.name}
                  className="w-full h-[200px] object-contain mb-4"
                />
              )}
              <p className="text-gray-700 font-medium mb-2">
                {featuredCar.name}
              </p>
              <p className="text-orange-500 font-bold mb-4">
                From ${featuredCar.price}
              </p>
              <div className="flex flex-wrap justify-between items-center text-sm text-green-800 font-medium border-t pt-2 gap-2">
                <div className="flex items-center gap-1">
                  <img src={carIcon} className="w-5 h-5" alt="" />
                  <span>{featuredCar.category}</span>
                </div>
                <div className="flex items-center gap-1">
                  <img src={gearStick} className="w-5 h-5" alt="" />
                  <span>{featuredCar.transmission}</span>
                </div>
                <div className="flex items-center gap-1">
                  <img src={petrolIcon} className="w-5 h-5" alt="" />
                  <span>{featuredCar.fuel}</span>
                </div>
                <div className="flex items-center gap-1">
                  <img src={carSeat} className="w-5 h-5" alt="" />
                  <span>{featuredCar.capacity}</span>
                </div>
              </div>

              {/* Tabs */}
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

              {/* Rent Form */}
              {selectedTab === "Rent" && (
                <div className="mt-4">
                  <img className="w-[400px] h-[156px]" src={map} alt="map" />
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
                    Sub total :{" "}
                    <span className="font-medium">{subtotal}RS</span>
                  </p>
                  <p className="text-lg font-bold text-gray-800 mt-1">
                    Total Price :{" "}
                    <span className="text-black">{subtotal}RS</span>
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
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default CarCollection;
