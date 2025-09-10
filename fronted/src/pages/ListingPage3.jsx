import React, { useContext } from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { listingDataContext } from "../context/ListingContext";

function ListingPage3() {
  let navigate = useNavigate();
  let {
    title, setTitle,
    description, setDescription,
    frontEndImage1, setFrontEndImage1,
    frontEndImage2, setFrontEndImage2,
    frontEndImage3, setFrontEndImage3,
    backEndImage1, setBackEndImage1,
    backEndImage2, setBackEndImage2,
    backEndImage3, setBackEndImage3,
    rent, setRent,
    city, setCity,
    landmark, setLandmark,
    category, setCategory,
    handleAddListing,
    adding,setAdding

  } = useContext(listingDataContext);

  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col items-center gap-6 overflow-auto relative py-6">
      {/* Back Button */}
      <div
        className="w-[45px] h-[45px] bg-red-500 cursor-pointer absolute top-6 left-6 rounded-full flex items-center justify-center shadow-md hover:bg-red-600 transition"
        onClick={() => navigate("/listingpage2")}
      >
        <FaArrowLeftLong className="w-[22px] h-[22px] text-white" />
      </div>

      {/* Heading */}
      <div className="w-[95%] md:w-[80%]">
        <h1 className="text-xl md:text-3xl font-semibold text-gray-800 tracking-wide">
          In {landmark.toUpperCase()}, {city.toUpperCase()}
        </h1>
      </div>

      {/* Image Section */}
      <div className="w-[95%] h-[400px] flex flex-col md:flex-row md:w-[80%] rounded-xl overflow-hidden shadow-lg bg-white">
        {/* First Image */}
        <div className="w-full h-[65%] md:w-[70%] md:h-full">
          <img
            src={frontEndImage1}
            alt="main"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Second + Third Images */}
        <div className="w-full h-[35%] flex md:w-[30%] md:h-full md:flex-col">
          <div className="w-1/2 md:w-full h-full border">
            <img
              src={frontEndImage2}
              alt="secondary"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="w-1/2 md:w-full h-full border">
            <img
              src={frontEndImage3}
              alt="tertiary"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="w-[95%] md:w-[80%] flex flex-col gap-3 bg-white rounded-xl shadow-md p-6">
        {/* Title, Category & Landmark */}
        <div className="text-lg md:text-2xl font-bold text-gray-900">
          {title.toUpperCase()} | {category.toUpperCase()} , {landmark.toUpperCase()}
        </div>

        {/* Description */}
        <div className="text-gray-700 text-base md:text-lg leading-relaxed">
          {description}
        </div>

        {/* Rent */}
        <div className="text-xl font-semibold text-green-600">
          Rs.{rent}/day
        </div>

        {/* Button */}
        <div>
          <button className="px-8 py-3 bg-red-500 text-white text-lg rounded-lg shadow hover:bg-red-600 hover:scale-105 transition-all" onClick={handleAddListing} disabled={adding}>
           {adding?"adding...":"Add Listing"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ListingPage3;

