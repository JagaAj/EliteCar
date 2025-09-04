import React, { useState, useEffect } from "react";
import axios from "axios";

const getStatusStyle = (status) => {
  switch (status) {
    case "Approved":
      return "text-green-600 bg-green-100";
    case "Pending":
      return "text-yellow-600 bg-yellow-100";
    case "Rejected":
      return "text-red-600 bg-red-100";
    default:
      return "";
  }
};

const AdminDash = () => {
  const [bookings, setBookings] = useState([]);

  // Fetch bookings from backend
  useEffect(() => {
    axios
      .get("http://localhost:8080/bookings")
      .then((res) => setBookings(res.data))
      .catch((err) => console.error("Error fetching bookings:", err));
  }, []);

  const handleStatusChange = (id, newStatus) => {
    axios
      .put(`http://localhost:8080/bookings/${id}/status`, {
        status: newStatus,
      })
      .then(() => {
        setBookings((prev) =>
          prev.map((booking) =>
            booking.id === id ? { ...booking, status: newStatus } : booking
          )
        );
      })
      .catch((err) => {
        console.error("Status update failed", err);
        alert("Failed to update status");
      });
  };

  return (
    <div className="min-h-screen  p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>

      {/* Stats (you can update dynamically later) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl shadow border">
          <h2 className="text-sm font-medium text-gray-500">Total Orders</h2>
          <p className="text-2xl font-bold text-gray-800">{bookings.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow border">
          <h2 className="text-sm font-medium text-gray-500">Total Sales</h2>
          <p className="text-2xl font-bold text-gray-800">
            $
            {bookings
              .reduce((total, b) => total + (b.totalPrice || 0), 0)
              .toLocaleString()}
          </p>
        </div>
      </div>

      {/* Booking Table */}
      <div className="bg-white p-6 rounded-xl shadow border">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Recent Orders
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left text-gray-700">
            <thead className="text-xs text-gray-500 uppercase bg-gray-100">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Car</th>
                <th className="px-6 py-3">Pickup Date/Time</th>
                <th className="px-6 py-3">Drop Date/Time</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Total Price</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4">{booking.id}</td>
                  <td className="px-6 py-4">{booking.carName}</td>
                  <td className="px-6 py-4">
                    {booking.pickupDatetime?.replace("T", " ")}
                  </td>
                  <td className="px-6 py-4">
                    {booking.dropDatetime?.replace("T", " ")}
                  </td>
                  <td className="px-6 py-4">
                    <select
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusStyle(
                        booking.status
                      )} outline-none`}
                      value={booking.status}
                      onChange={(e) =>
                        handleStatusChange(booking.id, e.target.value)
                      }
                    >
                      <option value="Approved">Approved</option>
                      <option value="Pending">Pending</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">${booking.totalPrice}</td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-gray-400">
                    No bookings found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDash;
