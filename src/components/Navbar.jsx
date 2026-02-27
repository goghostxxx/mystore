import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaHeart, FaMoon, FaSun, FaUser } from "react-icons/fa";
import { useShop } from "../context/ShopContext";

// Profile/Login Modal
const ProfileModal = ({ onClose, login, signup }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) login(username, password);
    else signup(username, password);
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white dark:bg-gray-800 p-6 rounded shadow-lg w-80 relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-xl font-bold"
        >
          &times;
        </button>
        <h2 className="text-xl font-bold mb-4 dark:text-white">
          {isLogin ? "Login" : "Sign Up"}
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Username"
            className="p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="p-2 rounded border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded transition">
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>
        <p className="mt-3 text-sm dark:text-gray-300">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <button onClick={() => setIsLogin(!isLogin)} className="text-blue-500 hover:underline">
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
};

const Navbar = () => {
  const { cart, wishlist, toggleTheme, darkMode, loginUser, signupUser, user, logoutUser } = useShop();
  const [showProfileModal, setShowProfileModal] = useState(false);
  const navigate = useNavigate();

  const handleProtectedRoute = (path) => {
    if (!user) setShowProfileModal(true);
    else navigate(path);
  };

  //  toggle for Tailwind dark mode
  const handleToggleTheme = () => {
    toggleTheme();
    document.documentElement.classList.toggle("dark");
  };

  return (
    <nav className="flex justify-between items-center p-4 shadow-md dark:bg-gray-800 dark:text-white sticky top-0 z-50">
      <Link
        to="/"
        className="font-bold text-xl cursor-pointer dark:text-white"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        MyStore
      </Link>

      <div className="flex items-center gap-4">
        {/* Dark Mode Button */}
        <button
          onClick={handleToggleTheme}
          className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
        >
          {darkMode ? <FaSun className="text-yellow-400" /> : <FaMoon />}
        </button>

        {/* Wishlist */}
        <div className="relative cursor-pointer" onClick={() => handleProtectedRoute("/wishlist")}>
          <FaHeart className="text-pink-500 hover:scale-110 hover:text-pink-600 transition" size={24} />
          {wishlist.length > 0 && (
            <span className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {wishlist.length}
            </span>
          )}
        </div>

        {/* Cart */}
        <div className="relative cursor-pointer" onClick={() => handleProtectedRoute("/cart")}>
          <FaShoppingCart className="text-blue-500 hover:scale-110 hover:text-blue-600 transition" size={24} />
          {cart.length > 0 && (
            <span className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cart.length}
            </span>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          {user ? (
            <div className="flex items-center gap-2 dark:text-white">
              <span className="font-medium">{user.username}</span>
              <button
                onClick={logoutUser}
                className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition text-sm"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowProfileModal(true)}
              className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            >
              <FaUser className="hover:scale-110 transition" size={24} />
            </button>
          )}
          {showProfileModal && (
            <ProfileModal onClose={() => setShowProfileModal(false)} login={loginUser} signup={signupUser} />
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;