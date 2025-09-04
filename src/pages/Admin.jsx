import React, { useState } from "react";
import userImage from "../assets/user.webp";
import AdminDash from "../components/DashboardComponent/AdminDash";
import AddProduct from "./AddProduct";
const Admin = () => {
  const [selectedSection, setSelectedSection] = useState("Dashboard");
  const [menuCollapsed, setMenuCollapsed] = useState(false);

  return (
    <div className="flex">
      <aside
        className={`${
          menuCollapsed ? "w-20" : "w-64"
        } h-screen bg-gray-50 p-4 transition-all duration-300 sticky top-0`}
      >
        <div className="flex gap-4">
          <button
            className="flex items-center justify-center p-2 rounded-md text-gray-600 hover:bg-gray-100"
            onClick={() => setMenuCollapsed((prev) => !prev)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 5.25h16.5m-16.5 6h16.5m-16.5 6h16.5"
              />
            </svg>
          </button>
          <div className="text-center py-8">
            <a
              href="/" // Adjust the link destination as needed
              className={`text-2xl font-bold text-purple-600 ${
                menuCollapsed ? "hidden" : "block"
              }`}
            >
              EliteCar
            </a>
          </div>
        </div>

        <ul className="flex flex-col space-y-4">
          {/* Home */}
          <li>
            <button
              onClick={() => setSelectedSection("Dashboard")}
              className={`flex items-center gap-3 w-full text-left p-4 rounded-lg transition-all duration-200 ${
                selectedSection === "Home"
                  ? "bg-purple-100 text-purple-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-5 h-5"
              >
                <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
                <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
              </svg>
              {!menuCollapsed && (
                <span className="text-sm font-medium">Dashboard</span>
              )}
            </button>
          </li>
          <li>
            <button
              onClick={() => setSelectedSection("AddProduct")}
              className={`flex items-center gap-3 w-full text-left p-4 rounded-lg transition-all duration-200 ${
                selectedSection === "AddProduct"
                  ? "bg-purple-100 text-purple-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-5 h-5"
              >
                <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
                <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
              </svg>
              {!menuCollapsed && (
                <span className="text-sm font-medium">Add product</span>
              )}
            </button>
          </li>
        </ul>
      </aside>

      <main className="flex-1 mx-auto p-8">
        <div className="flex justify-between sticky top-0 bg-white z-10 py-4">
          <div>
            <span className="font-lilita font-extrabold text-2xl items-center">
              Select your Favorite car
            </span>
          </div>

          <div className="flex items-center gap-6 pl-4">
            <button className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-8 h-8"
              >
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
              <img
                src={userImage}
                alt="User"
                className="w-full h-full rounded-full"
              />
            </div>
          </div>
        </div>

        {selectedSection === "Dashboard" && <AdminDash />}
        {selectedSection === "AddProduct" && <AddProduct />}
      </main>
    </div>
  );
};

export default Admin;
