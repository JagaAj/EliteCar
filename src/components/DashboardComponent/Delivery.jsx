import React, { useEffect, useState } from "react";
import redcoupe from "../../assets/DashboardImg/redcoupe.png";
import CarCard from "../../layouts/CarCard";
import axios from "axios";

const Delivery = () => {
  const [ongoing, setOngoing] = useState(null);
  const [history, setHistory] = useState([]);
  const userId = 1; // Replace with actual logged-in user's ID

  useEffect(() => {
    axios
      .get(`http://localhost:8080/bookings/${userId}/ongoing`)
      .then((res) => setOngoing(res.data))

      .catch((err) => console.error("Error fetching ongoing:", err));

    axios
      .get(`http://localhost:8080/bookings/${userId}/history`)
      .then((res) => setHistory(res.data))
      .catch((err) => console.error("Error fetching history:", err));
  }, []);

  return (
    <div className="min-h-screen p-6 flex flex-col items-center">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800">
          Elite<span className="text-black">Car</span>
          <span className="text-sm font-normal">Rental</span>
        </h1>
      </div>

      {/* Ongoing Order */}
      <div className="w-full max-w-4xl">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          Ongoing Order
        </h2>

        {ongoing ? (
          <div className="bg-white rounded-2xl shadow-lg border border-red-400 flex flex-col md:flex-row overflow-hidden">
            <div className="md:w-1/2 p-4 flex justify-center items-center bg-gray-100">
              <img
                src={redcoupe}
                alt={ongoing.carName}
                className="rounded-xl max-h-48 object-cover"
              />
            </div>
            <div className="md:w-1/2 p-6 flex flex-col justify-center gap-4">
              <h3 className="text-2xl font-bold text-blue-700">
                {ongoing.carName}
              </h3>
              <div className="text-gray-600">
                <p>
                  <span className="font-semibold">Pickup Date & Time:</span>{" "}
                  <span className="ml-2 text-gray-800">
                    {ongoing.pickupDatetime?.replace("T", " ")}
                  </span>
                </p>
                <p>
                  <span className="font-semibold">Dropoff Date & Time:</span>{" "}
                  <span className="ml-2 text-gray-800">
                    {ongoing.dropDatetime?.replace("T", " ")}
                  </span>
                </p>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-gray-500 italic">No ongoing orders.</p>
        )}
      </div>

      {/* Previous Orders */}
      <div className="w-full max-w-4xl mt-10">
        <h2 className="text-2xl font-semibold text-gray-700">
          Previous Orders
        </h2>
        <div className="mt-4 grid gap-4">
          {history.length > 0 ? (
            history.map((booking) => (
              <CarCard key={booking.id} booking={booking} />
            ))
          ) : (
            <p className="text-gray-500 italic">No previous orders.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Delivery;
