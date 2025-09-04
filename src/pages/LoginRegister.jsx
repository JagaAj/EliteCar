import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
// import { GoogleLogin } from "@react-oauth/google";
// import jwt_decode from "jwt-decode";

const LoginRegister = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER"); // 🆕 Role state
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setName("");
    setEmail("");
    setPassword("");
    setRole("USER");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!email || !password || (!isLogin && !name)) {
      alert("Please fill all fields.");
      setLoading(false);
      return;
    }

    const payload = isLogin
      ? { email, password }
      : { name, email, password, role }; // 🆕 include role

    const endpoint = isLogin
      ? "http://localhost:8080/auth/login"
      : "http://localhost:8080/auth/register";

    try {
      const res = await axios.post(endpoint, payload);
      const { role, userId, name } = res.data;

      localStorage.setItem("user", JSON.stringify({ userId, role, name }));

      navigate(role === "ADMIN" ? "/admin" : "/dashboard");
    } catch (err) {
      alert("Authentication failed. Please check your credentials.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 p-6 border border-gray-300 rounded-lg shadow-md bg-gray-50">
      <h1 className="text-center mb-6 text-2xl font-semibold text-gray-800">
        {isLogin ? "Login" : "Register"}
      </h1>

      <form className="flex flex-col" onSubmit={handleSubmit}>
        {!isLogin && (
          <>
            <div className="mb-4">
              <label
                htmlFor="name"
                className="block mb-2 font-medium text-gray-700"
              >
                Name:
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="role"
                className="block mb-2 font-medium text-gray-700"
              >
                Select Role:
              </label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="USER">User</option>
                <option value="ADMIN">Admin</option>
              </select>
            </div>
          </>
        )}

        <div className="mb-4">
          <label
            htmlFor="email"
            className="block mb-2 font-medium text-gray-700"
          >
            Email:
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label
            htmlFor="password"
            className="block mb-2 font-medium text-gray-700"
          >
            Password:
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
            minLength={6}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-lg ${
            loading ? "opacity-70 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Please wait..." : isLogin ? "Login" : "Register"}
        </button>
      </form>

      <button
        onClick={toggleForm}
        className="mt-4 w-full px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 sm:text-lg"
      >
        {isLogin ? "Switch to Register" : "Switch to Login"}
      </button>
    </div>
  );
};

export default LoginRegister;
