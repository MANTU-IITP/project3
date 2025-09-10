import React, { useState, useContext, useEffect } from "react";

import {
  FaSearch,
  FaUserCircle,
  FaBars,
  FaHome,
  FaStore,
  FaFire,
} from "react-icons/fa";
import { MdVilla, MdPool } from "react-icons/md";
import { GiFarmTractor, GiBed, GiVillage } from "react-icons/gi";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthDataContext } from "../context/AuthContext";
import { userDataContext } from "../context/UserContext";
import { listingDataContext } from "../context/ListingContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  let { userData, setUserData } = useContext(userDataContext);
  let navigate = useNavigate();
  let { serverUrl } = useContext(AuthDataContext);
  let [cate,setCate]=useState()
  let {listingData,setListingData,newListingData,setNewListingData}=useContext(listingDataContext)

  // 🔹 Mount hone par current user check karo
  useEffect(() => {
    const fetchUser = async () => {
      try {
        let res = await axios.get(serverUrl + "/api/user/currentuser", {
          withCredentials: true,
        });
       
        setUserData(res.data);
        console.log("User fetched:", res.data);
        
      } catch (err) {
        console.log("No active user");
      }
    };
    fetchUser();
  }, [serverUrl, setUserData]);

  // 🔹 Logout handler
  const handleLogout = async () => {
    try {
      await axios.post(
        serverUrl + "/api/auth/logout",
        {},
        { withCredentials: true }
      );
      setUserData(null);
      setMenuOpen(false);
      navigate("/"); // logout ke baad home bhejna
    } catch (error) {
      console.log(error);
    }
  };

  // 🔹 Protected Navigation (Login check)
  const handleProtectedNavigation = (path) => {
    if (userData) {
      navigate(path);
    } else {
      navigate("/login"); // agar login nahi hai to login page
    }
    setMenuOpen(false);
  };

  // 🔹 User Initial
  const getUserInitial = () => {
    if (userData && userData.name) {
      return userData.name.charAt(0).toUpperCase();
    }
    return null;
  };
const handleCategory = (category) => {
  setCate(category);

  if (category.toLowerCase() === "trending") {
    setNewListingData(listingData);
  } else {
    setNewListingData(
      listingData.filter(
        (list) => list.category?.toLowerCase() === category.toLowerCase()
      )
    );
  }
};


  return (
    <div className="w-full shadow-md sticky top-0 bg-white z-50">
      {/* 🔹 Top Navbar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between px-4 md:px-8 py-3 bg-white gap-3">
        {/* Left : Logo */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="flex items-center space-x-2 text-red-500 font-bold text-xl">
          
            <span className="hidden sm:block">Wanderhub</span>
          </div>

          {/* Right section for mobile */}
          <div className="flex items-center space-x-4 md:hidden">
            <div
              className="flex items-center border rounded-full px-2 py-1 space-x-2 cursor-pointer hover:shadow-md"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <FaBars className="text-gray-600" />
              {getUserInitial() ? (
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-red-500 text-white font-bold">
                  {getUserInitial()}
                </div>
              ) : (
                <FaUserCircle className="text-gray-600 text-2xl" />
              )}
            </div>
          </div>
        </div>

        {/* Search bar */}
        <div className="order-last md:order-none w-full md:w-[40%]">
          <div className="flex items-center border rounded-full shadow-sm px-4 py-2">
            <input
              type="text"
              placeholder="Any Where | Any Location | Any City"
              className="flex-grow outline-none text-gray-600 text-sm"
            />
            <FaSearch className="text-red-500 text-lg cursor-pointer" />
          </div>
        </div>

        {/* Right : User menu for desktop */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            className="text-sm font-medium"
            onClick={() => handleProtectedNavigation("/listingpage1")}
          >
            List your home
          </button>
          <div
            className="flex items-center border rounded-full px-2 py-1 space-x-2 cursor-pointer hover:shadow-md"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <FaBars className="text-gray-600" />
            {getUserInitial() ? (
              <div className="w-8 h-8 flex items-center justify-center rounded-full bg-red-500 text-white font-bold">
                {getUserInitial()}
              </div>
            ) : (
              <FaUserCircle className="text-gray-600 text-2xl" />
            )}
          </div>
        </div>

        {/* 🔹 Dropdown Menu */}
        {menuOpen && (
          <div className="absolute right-6 top-16 w-48 bg-white border rounded-lg shadow-lg py-2 z-50">
            <ul className="flex flex-col text-sm">
              {!userData && (
                <li
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    navigate("/login");
                    setMenuOpen(false);
                  }}
                >
                  Login
                </li>
              )}
              {userData && (
                <li
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={handleLogout}
                >
                  Logout
                </li>
              )}
              <li
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => handleProtectedNavigation("/listingpage1")}
              >
                List your Home
              </li>
              <li
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => handleProtectedNavigation("/mylisting")}
              >
                My Listing
              </li>
              <li
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => handleProtectedNavigation("/listingpage3")}
              >
                Check Booking
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* 🔹 Bottom Categories */}
      <div className="flex items-center space-x-6 md:space-x-10 px-4 md:px-8 py-2 text-sm overflow-x-auto scrollbar-hide">
        <span className="flex flex-col items-center cursor-pointer" onClick={()=>{handleCategory("trending") ;
          setCate("")}}>
          <FaFire className="text-xl text-red-500" /> Trending
        </span>
        <span className={`flex flex-col items-center cursor-pointer${cate=="Villa"?"border-[#a6a5a5]":""}`} onClick={()=>handleCategory("villa")}>
          <MdVilla className="text-xl" /> Villa
        </span>
        <span className={`flex flex-col items-center cursor-pointer ${cate === "Farm House" ? "border-b-2 border-red-500" : ""}`} 
  onClick={() => handleCategory("Farm House")}>
          <GiFarmTractor className="text-xl" /> Farm House
        </span>
        <span className={`flex flex-col items-center cursor-pointer ${cate === "Pool House" ? "border-b-2 border-red-500" : ""}`} 
  onClick={() => handleCategory("Pool House")}>
          <MdPool className="text-xl" /> Pool House
        </span>
        <span className={`flex flex-col items-center cursor-pointer ${cate === "Rooms" ? "border-b-2 border-red-500" : ""}`} 
  onClick={() => handleCategory("Rooms")}>
          <GiBed className="text-xl" /> Rooms
        </span>
        <span className={`flex flex-col items-center cursor-pointer ${cate === "Flat" ? "border-b-2 border-red-500" : ""}`} 
  onClick={() => handleCategory("Flat")}>
          <FaHome className="text-xl" /> Flat
        </span>
        <span className={`flex flex-col items-center cursor-pointer ${cate === "Pg" ? "border-b-2 border-red-500" : ""}`} 
  onClick={() => handleCategory("Pg")}>
          <GiVillage className="text-xl" /> PG
        </span>
        <span className={`flex flex-col items-center cursor-pointer ${cate === "Cabin" ? "border-b-2 border-red-500" : ""}`} 
  onClick={() => handleCategory("Cabin")}>
          <FaHome className="text-xl" /> Cabins
        </span>
        <span className={`flex flex-col items-center cursor-pointer ${cate === "Shops" ? "border-b-2 border-red-500" : ""}`} 
  onClick={() => handleCategory("Shops")}>
          <FaStore className="text-xl" /> Shops
        </span>
      </div>
    </div>
  );
};

export default Navbar;

