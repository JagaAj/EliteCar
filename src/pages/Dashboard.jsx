import React, { useState, useEffect } from "react";
import trafficJam from "../assets/trafficJam.png";
import DeliveryTime from "../assets/DeliveryTime.png";
import HomeD from "../components/DashboardComponent/HomeD";
import CarCollection from "../components/DashboardComponent/CarCollection";
import Favourite from "../components/DashboardComponent/Favourite";
import AskQuestion from "../assets/DashboardImg/AskQuestion.png";
import Logout from "../assets/DashboardImg/Logout.png";
import userImage from "../assets/user.webp";
import Delivery from "../components/DashboardComponent/Delivery";
import ContactForm from "../components/DashboardComponent/ContactUS";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedSection, setSelectedSection] = useState("Home");
  const [menuCollapsed, setMenuCollapsed] = useState(false);

  useEffect(() => {
    if (location.state?.section) {
      setSelectedSection(location.state.section);
    }
  }, [location.state]);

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
              onClick={() => setSelectedSection("Home")}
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
                <span className="text-sm font-medium">Home</span>
              )}
            </button>
          </li>

          {/* Traffic */}
          <li>
            <button
              onClick={() => setSelectedSection("Traffic")}
              className={`flex items-center gap-3 w-full text-left p-4 rounded-lg transition-all duration-200 ${
                selectedSection === "Traffic"
                  ? "bg-purple-100 text-purple-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <img src={trafficJam} alt="Traffic Jam" className="w-5 h-5" />
              {!menuCollapsed && (
                <span className="text-sm font-medium">Cars</span>
              )}
            </button>
          </li>

          {/* Favorites */}
          <li>
            <button
              onClick={() => setSelectedSection("Favorites")}
              className={`flex items-center gap-3 w-full text-left p-4 rounded-lg transition-all duration-200 ${
                selectedSection === "Favorites"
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
                <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
              </svg>
              {!menuCollapsed && (
                <span className="text-sm font-medium">Favorites</span>
              )}
            </button>
          </li>

          {/* Delivery */}
          <li>
            <button
              onClick={() => setSelectedSection("Delivery")}
              className={`flex items-center gap-3 w-full text-left p-4 rounded-lg transition-all duration-200 ${
                selectedSection === "Delivery"
                  ? "bg-purple-100 text-purple-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <img src={DeliveryTime} alt="Delivery Time" className="w-5 h-5" />
              {!menuCollapsed && (
                <span className="text-sm font-medium">Delivery</span>
              )}
            </button>
          </li>
        </ul>

        <div className="mt-auto">
          <ul className="flex flex-col space-y-4 pt-4 border-t mt-40">
            {/* Ask Question */}
            <li>
              <button
                onClick={() => setSelectedSection("AskQuestion")}
                className={`flex items-center gap-3 w-full text-left p-4 rounded-lg transition-all duration-200 ${
                  selectedSection === "AskQuestion"
                    ? "bg-purple-100 text-purple-600"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <img src={AskQuestion} alt="Ask Question" className="w-5 h-5" />
                {!menuCollapsed && (
                  <span className="text-sm font-medium">Ask Question</span>
                )}
              </button>
            </li>

            {/* Logout */}
            <li>
              <button
                onClick={() => {
                  const confirmed = window.confirm(
                    "Are you sure you want to logout?"
                  );
                  if (confirmed) {
                    navigate("/");
                  }
                }}
                className={`flex items-center gap-3 w-full text-left p-4 rounded-lg transition-all duration-200 ${
                  selectedSection === "Logout"
                    ? "bg-purple-100 text-purple-600"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <img src={Logout} alt="Logout" className="w-5 h-5" />
                {!menuCollapsed && (
                  <span className="text-sm font-medium">Logout</span>
                )}
              </button>
            </li>
          </ul>
        </div>
      </aside>

      <main className="flex-1 mx-auto p-8">
        {selectedSection === "Home" && <HomeD />}
        {selectedSection === "Traffic" && <CarCollection />}
        {selectedSection === "Favorites" && <Favourite />}
        {selectedSection === "Delivery" && <Delivery />}
        {selectedSection === "AskQuestion" && <ContactForm />}
      </main>
    </div>
  );
};

export default Dashboard;
