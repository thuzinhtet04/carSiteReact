import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Car,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ShieldCheck,
  LogOut,
  User as UserIcon,
  LayoutDashboard,
} from "lucide-react";
import { useCars } from "../context/CarContext";

export const Header: React.FC = () => {
  const { cars, currentUser, logout } = useCars();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Mega Menu States
  const [newMenuTab, setNewMenuTab] = useState<"Brand" | "Type">("Brand");
  const [hoveredItem, setHoveredItem] = useState<string>("Mercedes-Benz");

  // Data Lists matching the screenshot
  const brands = [
    "Acura",
    "Alfa Romeo",
    "Audi",
    "BMW",
    "Buick",
    "Cadillac",
    "Chevrolet",
    "Dodge",
    "Ford",
    "Genesis",
    "GMC",
    "Honda",
    "Hyundai",
    "INEOS",
    "INFINITI",
    "Jaguar",
    "Jeep",
    "Kia",
    "Land Rover",
    "Lexus",
    "Lincoln",
    "Maserati",
    "Mazda",
    "Mercedes-Benz",
    "MINI",
    "Mitsubishi",
    "Nissan",
    "Porsche",
    "Subaru",
    "Toyota",
    "VinFast",
    "Volkswagen",
    "Volvo",
  ];

  const bodyTypes = [
    "SUV",
    "Sedan",
    "Truck",
    "Van",
    "Coupe",
    "Convertible",
    "Wagon",
    "Hatchback",
  ];

  const usedCarSubMenu = [
    { name: "Used EVs", path: "/shop?status=Used&fuelType=Electric" },
    { name: "Used SUVs", path: "/shop?status=Used&bodyType=SUV" },
    { name: "Used Trucks", path: "/shop?status=Used&bodyType=Truck" },
    { name: "Under $15,000", path: "/shop?status=Used&maxPrice=15000" },
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-black text-white shadow-md font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex-shrink-0 flex items-center cursor-pointer"
            onClick={() => navigate("/")}
          >
            <div className="flex items-center gap-1">
              <span className="font-extrabold text-3xl tracking-tight">
                True
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
                  Car
                </span>
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 h-full items-center">
            <Link
              to="/new"
              className="text-sm font-medium text-gray-300 hover:text-white"
            >
              New
            </Link>

            {/* USED CARS MENU */}
            <div
              className="relative h-full flex items-center group"
              onMouseEnter={() => setActiveDropdown("Used")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`flex items-center space-x-1 text-sm font-medium focus:outline-none h-full border-b-4 transition-all ${
                  activeDropdown === "Used"
                    ? "text-white border-indigo-500"
                    : "text-gray-300 border-transparent hover:text-white"
                }`}
              >
                <span>Used</span>
                <ChevronDown
                  size={14}
                  className={`transform transition-transform duration-200 ${
                    activeDropdown === "Used" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`absolute top-full left-0 w-56 bg-white text-gray-900 shadow-xl rounded-b-md py-2 transition-all duration-200 transform origin-top ${
                  activeDropdown === "Used"
                    ? "opacity-100 scale-y-100"
                    : "opacity-0 scale-y-0 invisible"
                }`}
              >
                {usedCarSubMenu.map((item) => (
                  <div
                    key={item.name}
                    onClick={() => handleNavigation(item.path)}
                    className="px-4 py-3 hover:bg-gray-50 cursor-pointer flex items-center justify-between group/item"
                  >
                    <span className="text-gray-700 group-hover/item:text-indigo-600 group-hover/item:translate-x-1 transition-all duration-200">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to="/sell"
              className="text-sm font-medium text-gray-300 hover:text-white"
            >
              Sell Your Car
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {/* Always visible Admin Button for testing */}
            <Link
              to="/admin"
              className="flex items-center space-x-1 text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded transition-colors"
            >
              <LayoutDashboard size={14} />
              <span>Admin Panel</span>
            </Link>

            {currentUser ? (
              <div className="flex items-center space-x-3 ml-2">
                <div className="text-sm text-gray-300">
                  Hi, {currentUser.name.split(" ")[0]}
                </div>
                <button
                  onClick={handleLogout}
                  className="text-sm font-medium text-white hover:text-gray-300 flex items-center"
                >
                  <LogOut size={14} className="mr-1" /> Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4 ml-2">
                <Link
                  to="/login"
                  className="text-sm font-medium text-gray-300 hover:text-white"
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  className="text-sm font-medium text-white hover:text-gray-300"
                >
                  Sign up
                </Link>
              </div>
            )}

            {!currentUser && (
              <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 border border-gray-700">
                <UserIcon size={16} />
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-800 overflow-y-auto max-h-[80vh]">
          <div className="pt-2 pb-3 space-y-1 px-4">
            <div className="py-2">
              <Link
                to="/new"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-3 text-base font-medium text-white hover:text-indigo-400"
              >
                New
              </Link>
            </div>

            <div className="text-gray-400 text-xs uppercase font-bold tracking-wider mt-6 mb-2">
              Used
            </div>
            {usedCarSubMenu.map((item) => (
              <div
                key={item.name}
                onClick={() => handleNavigation(item.path)}
                className="block py-2 text-white pl-4 hover:text-indigo-400 cursor-pointer border-b border-gray-800"
              >
                {item.name}
              </div>
            ))}

            <div className="mt-6 pt-4 border-t border-gray-800">
              <Link
                to="/sell"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-3 text-base font-medium text-white hover:text-indigo-400"
              >
                Sell Your Car
              </Link>
              <Link
                to="/admin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-3 text-base font-medium text-indigo-400 hover:text-indigo-300"
              >
                Admin Panel
              </Link>

              {!currentUser ? (
                <div className="flex flex-col space-y-2 mt-4">
                  <Link
                    to="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-center py-2 bg-gray-800 rounded text-white"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-center py-2 bg-indigo-600 rounded text-white"
                  >
                    Sign up
                  </Link>
                </div>
              ) : (
                <button
                  onClick={handleLogout}
                  className="block w-full text-left py-3 text-base font-medium text-red-400 hover:text-red-300"
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
