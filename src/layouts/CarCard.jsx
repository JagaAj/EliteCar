import React from "react";

const getStatusStyle = (status) => {
  switch (status) {
    case "Approved":
      return "text-green-600 bg-green-100";
    case "Pending":
      return "text-yellow-600 bg-yellow-100";
    case "Rejected":
      return "text-red-600 bg-red-100";
    case "Completed":
      return "text-blue-600 bg-blue-100";
    default:
      return "text-gray-600 bg-gray-100";
  }
};

const CarCard = ({ booking }) => {
  return (
    <div className="bg-white shadow rounded-lg p-4 flex flex-col md:flex-row justify-between items-start md:items-center">
      <div>
        <h3 className="text-lg font-semibold text-blue-800">
          {booking.carName}
        </h3>
        <p className="text-gray-600 text-sm">
          Pickup: {booking.pickupDatetime?.replace("T", " ")}
        </p>
        <p className="text-gray-600 text-sm">
          Drop: {booking.dropDatetime?.replace("T", " ")}
        </p>
        <p className="text-gray-800 font-bold mt-2">
          Total: ₹{booking.totalPrice}
        </p>
      </div>

      {/* Status Display */}
      <div
        className={`mt-2 md:mt-0 px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(
          booking.status
        )}`}
      >
        {booking.status}
      </div>
    </div>
  );
};

export default CarCard;
