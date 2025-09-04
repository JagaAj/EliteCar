import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import LoginRegister from "./pages/LoginRegister";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import ContactForm from "./components/DashboardComponent/ContactUS";
function App() {
  const location = useLocation();

  // Check if the current route is /dashboard
  const hideNavbar = ["/dashboard", "/admin"].includes(location.pathname);

  return (
    <div>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contactUs" element={<ContactForm />} />
        <Route path="/login-register" element={<LoginRegister />} />
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/admin" element={<Admin />} />
      </Routes>
    </div>
  );
}

export default App;
