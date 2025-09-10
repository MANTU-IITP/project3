import React, { useContext, useState, useEffect } from "react";
import { listingDataContext } from "../context/ListingContext";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../context/UserContext";
import { RxCross2 } from "react-icons/rx";
import axios from "axios";
import { AuthDataContext } from "../context/AuthContext";
import { FaStar } from "react-icons/fa";
import { bookingDataContext } from "../context/BookingContext";
function ViewCard() {
  let navigate = useNavigate();
  const { selectedListing } = useContext(listingDataContext);
  let { userData } = useContext(userDataContext);
  let [updatePopUp, setUpdatePopUp] = useState(false);
  let [bookingPopUp, setBookingPopUp] = useState(false)

  // States
  const [title, setTitle] = useState(selectedListing?.title || "");
  const [description, setDescription] = useState(selectedListing?.description || "");
  const [backEndImage1, setBackEndImage1] = useState(null);
  const [backEndImage2, setBackEndImage2] = useState(null);
  const [backEndImage3, setBackEndImage3] = useState(null);
  const [rent, setRent] = useState(selectedListing?.rent || "");
  const [city, setCity] = useState(selectedListing?.city || "");
  const [landmark, setLandmark] = useState(selectedListing?.landMark || "");
  const [category, setCategory] = useState(selectedListing?.category || "");

  let { serverUrl } = useContext(AuthDataContext);
  const { updating, setUpdating } = useContext(listingDataContext);
  let { deleting, setDeleting } = useContext(listingDataContext);
  let [minDate, setMinDate] = useState("")
  let {
     checkIn, setCheckIn,
    checkOut, setCheckOut,
    total, setTotal,
    night, setNight
  }=useContext(bookingDataContext)

  useEffect(() => {
  if (checkIn && checkOut) {
    let inDate = new Date(checkIn);
    let outDate = new Date(checkOut);
    let n = (outDate - inDate) / (24 * 60 * 60 * 1000);

    setNight(n);

    let airBnbCharge = (cardDetails.rent * (7 / 100));
    let tax = (cardDetails.rent * (7 / 100));

    if (n > 0) {
      setTotal((selectedListing.rent * n) + airBnbCharge + tax);
    } else {
      setTotal(0);
    }
  }
}, [checkIn, checkOut, selectedListing.rent, total]);


  // ✅ Update Listing
  const handleUpdateListing = async () => {
    setUpdating(true);
    try {
      let formData = new FormData();
      formData.append("title", title);
      if (backEndImage1) formData.append("image1", backEndImage1);
      if (backEndImage2) formData.append("image2", backEndImage2);
      if (backEndImage3) formData.append("image3", backEndImage3);
      formData.append("description", description);
      formData.append("rent", rent);
      formData.append("city", city);
      formData.append("landMark", landmark);
      formData.append("category", category);

      let result = await axios.post(
        `${serverUrl}/api/listing/update/${selectedListing._id}`,
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      setUpdating(false);
      console.log("✅ Listing updated successfully:", result.data);

      navigate("/");
    } catch (err) {
      setUpdating(false);
      console.error("❌ Error updating listing:", err.response?.data || err.message);
    }
  };



  const handleDeleteListing = async () => {
    setDeleting(true);
    try {
      let result = await axios.delete(
        `${serverUrl}/api/listing/delete/${selectedListing._id}`,
        { withCredentials: true }
      );
      console.log(result.data);
      navigate("/")
      setDeleting(false);
    } catch (error) {
      console.log(error);
      setDeleting(false);
    }
  };





  if (!selectedListing) {
    return <div className="text-center mt-20">No data found ❌</div>;
  }


  useEffect(() => {
    let today = new Date().toISOString().split('T')[0];
    setMinDate(today);
  }, []);

  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col items-center gap-6 overflow-auto relative py-6">
      {/* Back Button */}
      <div
        className="w-[45px] h-[45px] bg-red-500 cursor-pointer absolute top-6 left-6 rounded-full flex items-center justify-center shadow-md hover:bg-red-600 transition"
        onClick={() => navigate("/")}
      >
        <FaArrowLeftLong className="w-[22px] h-[22px] text-white" />
      </div>

      {/* Heading */}
      <div className="w-[95%] md:w-[80%] ">
        <h1 className="text-xl md:text-3xl font-semibold text-gray-800 tracking-wide ">
          {` In ${selectedListing.landMark.toUpperCase()}, ${selectedListing.city.toUpperCase()}`}
        </h1>
      </div>

      {/* Image Section */}
      <div className="w-[95%] h-[400px] flex flex-col md:flex-row md:w-[80%] rounded-xl overflow-hidden shadow-lg bg-white">
        <div className="w-full h-[65%] md:w-[70%] md:h-full">
          <img
            src={selectedListing.image1}
            alt="main"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="w-full h-[35%] flex md:w-[30%] md:h-full md:flex-col">
          <div className="w-1/2 md:w-full h-full border">
            <img
              src={selectedListing.image2}
              alt="secondary"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="w-1/2 md:w-full h-full border">
            <img
              src={selectedListing.image3}
              alt="tertiary"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="w-[95%] md:w-[80%] flex flex-col gap-3 bg-white rounded-xl shadow-md p-6">
        <div className="text-lg md:text-2xl font-bold text-gray-900">
          {`${selectedListing.title.toUpperCase()} , ${selectedListing.category.toUpperCase()}, ${selectedListing.landMark}`}
        </div>
        <div className="text-gray-700 text-base md:text-lg leading-relaxed">
          {selectedListing.description}
        </div>
        <div className="text-xl font-semibold text-green-600">
          Rs.{selectedListing.rent}/day
        </div>

        {/* Buttons */}
        <div>
          {selectedListing.host === userData._id ? (
            <button
              className="px-8 py-3 bg-red-500 text-white text-lg rounded-lg shadow hover:bg-red-600 hover:scale-105 transition-all"
              onClick={() => setUpdatePopUp(true)}
            >
              Edit Listing
            </button>
          ) : (
            <button className="px-8 py-3 bg-red-500 text-white text-lg rounded-lg shadow hover:bg-red-600 hover:scale-105 transition-all" onClick={() => setBookingPopUp(prev => !prev)}>
              Booking
            </button>
          )}
        </div>

        {/* Update Listing Popup */}
        {updatePopUp && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
            {/* Close Button */}
            <RxCross2
              className="absolute top-6 right-6 w-[35px] h-[35px] bg-red-500 text-white cursor-pointer rounded-full flex items-center justify-center shadow hover:bg-red-600 transition"
              onClick={() => setUpdatePopUp(false)}
            />

            {/* Popup Form */}
            <form
              className="max-w-[600px] w-[95%] flex flex-col gap-6 bg-white p-8 rounded-2xl shadow-2xl overflow-y-auto max-h-[90vh]"
              onSubmit={(e) => e.preventDefault()}
            >
              {/* Heading */}
              <h2 className="text-3xl font-bold text-center text-red-500 tracking-wide">
                ✨ Update Your Listing
              </h2>

              {/* Title */}
              <div className="flex flex-col gap-2">
                <label className="text-lg font-medium">Title</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              {/* Description */}
              <div className="flex flex-col gap-2">
                <label className="text-lg font-medium">Description</label>
                <textarea
                  className="w-full border border-gray-300 rounded-xl px-4 py-2 min-h-[100px] focus:outline-none focus:ring-2 focus:ring-red-400"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>

              {/* Image Uploads (Vertical) */}
              <div className="flex flex-col gap-6">
                {[1, 2, 3].map((num, i) => (
                  <div key={i} className="flex flex-col gap-2">
                    <label className="font-medium">{`Image ${num}`}</label>
                    <img
                      src={
                        (num === 1 && backEndImage1
                          ? URL.createObjectURL(backEndImage1)
                          : num === 2 && backEndImage2
                            ? URL.createObjectURL(backEndImage2)
                            : num === 3 && backEndImage3
                              ? URL.createObjectURL(backEndImage3)
                              : num === 1
                                ? selectedListing.image1
                                : num === 2
                                  ? selectedListing.image2
                                  : selectedListing.image3)
                      }
                      alt={`img${num}`}
                      className="w-full h-[180px] object-cover rounded-xl border"
                    />
                    <input
                      type="file"
                      onChange={(e) =>
                        num === 1
                          ? setBackEndImage1(e.target.files[0])
                          : num === 2
                            ? setBackEndImage2(e.target.files[0])
                            : setBackEndImage3(e.target.files[0])
                      }
                    />
                  </div>
                ))}
              </div>

              {/* Rent */}
              <div className="flex flex-col gap-2">
                <label className="text-lg font-medium">Rent (per day)</label>
                <input
                  type="number"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                  value={rent}
                  onChange={(e) => setRent(e.target.value)}
                  required
                />
              </div>

              {/* City */}
              <div className="flex flex-col gap-2">
                <label className="text-lg font-medium">City</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
              </div>

              {/* Landmark */}
              <div className="flex flex-col gap-2">
                <label className="text-lg font-medium">Landmark</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  required
                />
              </div>

              {/* Category */}
              <div className="flex flex-col gap-2">
                <label className="text-lg font-medium">Category</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                />
              </div>

              {/* Submit */}
              <button
                className="mt-4 px-8 py-3 bg-red-500 text-white text-lg rounded-xl self-center shadow-md hover:bg-red-600 transition"
                onClick={handleUpdateListing}
                disabled={updating}
              >
                {updating ? "Updating..." : "Update Listing"}
              </button>
              <button
                className="mt-4 px-8 py-3 bg-red-500 text-white text-lg rounded-xl self-center shadow-md hover:bg-red-600 transition" onClick={handleDeleteListing} disabled={deleting}

              >
                {deleting ? "Deleting..." : "Delete Listing"}
              </button>
            </form>
          </div>
        )}


        {bookingPopUp && (
          <div className="w-[100%] min-h-[100%] flex items-center justify-center flex-col gap-[30px] bg-[#ffffffcd] absolute top-0 z-[100] p-[20px] backdrop-blur-sm md:flex-row md:gap-[100px]">

            <RxCross2
              className="w-[30px] h-[30px] bg-[red] cursor-pointer absolute top-[6%] left-[25px] rounded-[50%] flex items-center justify-center"
              onClick={() => setBookingPopUp(false)}
            />

            <form className="max-w-[450px] w-[90%] h-[450px] overflow-auto bg-[#f3f1f1] p-[20px] rounded-lg flex items-center justify-start flex-col gap-[10px] border-[1px] border-[#dddddd]">
              <h1 className="w-[100%] flex items-center justify-center py-[10px] text-[25px] border-b-[1px] border-[#a3a3a3]">
                Confirm & Book
              </h1>


              <div className="w-[90%] flex items-center justify-start gap-[10px] mt-[20px] md:justify-center flex-col md:flex-row md:items-start">

                <label
                  htmlFor="checkIn"
                  className="text-[18px] md:text-[20px]"
                >
                  CheckIn
                </label>

                <input
                  type="date"
                  id="checkIn"
                  min={minDate}
                  className="border-[2px] border-[#555556] w-[200px] h-[40px] rounded-[10px] bg-transparent px-[10px] text-[15px] md:text-[18px]"
                  required onChange={(e)=>setCheckIn(e.target.value)} value={checkIn}
                />
              </div>


              <div className="w-[90%] flex items-center justify-start gap-[10px] mt-[20px] md:justify-center flex-col md:flex-row md:items-start">

                <label
                  htmlFor="checkout"
                  className="text-[18px] md:text-[20px]"
                >
                  CheckOut
                </label>

                <input
                  type="date"
                  id="checkout"
                  min={minDate}
                  className="border-[2px] border-[#555556] w-[200px] h-[40px] rounded-[10px] bg-transparent px-[10px] text-[15px] md:text-[18px]"
                  required onChange={(e)=>setCheckOut(e.target.value)} value={checkOut}
                />
              </div>

              <div className="w-[100%] flex items-center justify-center">
                <button className="px-[80px] py-[10px] bg-[red] text-[white] text-[18px] md:px-[100px] rounded-md text-nowrap mt-[30px]">
                  Book Now
                </button>
              </div>


            </form>

            <div className="max-w-[450px] w-[90%] h-[450px] bg-[#f7fbfcfe] p-[20px] rounded-lg flex items-center justify-center flex-col gap-[18px] border-[1px] border-[#e2e1e1]">
              <div className="w-[95%] h-[30%] border-[1px] border-[#dedddd] rounded-lg flex justify-center items-center gap-[8px] p-[20px] overflow-hidden">

                <div className="w-[70px] h-[90px] flex items-center justify-center flex-shrink-0 rounded-lg md:w-[100px] md:h-[100px]">
                  <img
                    className="w-[100%] h-[100%] rounded-lg"
                    src={selectedListing.image1}
                    alt=""
                  />
                </div>
                <div className="w-[80%] h-[100px] gap-[5px]">
                  <h1 className="w-[90%] truncate">
                    {`IN $ ${selectedListing.landMark.toUpperCase()}, ${selectedListing.city.toUpperCase()}`}
                  </h1>

                  <h1>{selectedListing.title.toUpperCase()}</h1>
                  <h1>{selectedListing.category.toUpperCase()}</h1>

                  <h1 className="flex items-center justify-start gap-[5px]">
                    <FaStar className="text-[#eb6262]" />
                    {selectedListing.ratings}
                  </h1>
                </div>


              </div>
            </div>


          </div>
        )}





      </div>
    </div>
  );
}

export default ViewCard;

