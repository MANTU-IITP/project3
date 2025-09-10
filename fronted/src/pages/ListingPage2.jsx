import React, { useContext } from "react";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { FaHome, FaSwimmingPool, FaHotel, FaBuilding, FaBed, FaWarehouse, FaStore } from "react-icons/fa";
import { listingDataContext } from "../context/ListingContext";


function ListingPage2() {
  const navigate = useNavigate();
  let {category, setCategory}=useContext(listingDataContext);

  const categories = [
    { name: "Villa", icon: <FaHome size={30} /> },
    { name: "Farm House", icon: <FaWarehouse size={30} /> },
    { name: "Pool House", icon: <FaSwimmingPool size={30} /> },
    { name: "Rooms", icon: <FaHotel size={30} /> },
    { name: "Flat", icon: <FaBuilding size={30} /> },
    { name: "PG", icon: <FaBed size={30} /> },
    { name: "Cabin", icon: <FaWarehouse size={30} /> },
    { name: "Shops", icon: <FaStore size={30} /> },
  ];

  return (
    <div className="w-full h-[100vh] bg-white flex flex-col items-center relative p-6">
      {/* Back Button */}
      <div
        className="w-[50px] h-[50px] bg-[red] cursor-pointer absolute top-[20px] left-[20px] rounded-full flex items-center justify-center shadow-md"
        onClick={() => navigate(-1)}
      >
        <FaArrowLeftLong className="w-[25px] h-[25px] text-white" />
      </div>

      {/* Header */}
      <h2 className="text-[22px] font-semibold text-center mt-[80px] mb-8">
        Which of these best describes your place?
      </h2>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-[700px]" >
        {categories.map((cat, idx) => (
          <div
  key={idx}
  className={`border-[2px] rounded-lg p-6 flex flex-col items-center justify-center gap-3 cursor-pointer transition
    ${category === cat.name ? "border-[#f14242] shadow-lg" : "border-gray-300 hover:shadow-md hover:border-[#f14242]"}`}
  onClick={() => setCategory(cat.name)}
>
  {cat.icon}
  <p className="text-[16px] font-medium">{cat.name}</p>
</div>

        ))}
      </div>

      {/* Next Button */}
      <button
        className="px-[50px] py-[12px] bg-[red] text-white text-[18px] md:px-[100px] rounded-lg absolute bottom-[30px] right-[30px] shadow-lg hover:bg-red-600 transition" disabled={!category}
        onClick={() => navigate("/listingpage3")}
      >
        Next
      </button>
    </div>
  );
}

export default ListingPage2;
