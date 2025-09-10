import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import { AuthDataContext } from "./AuthContext";
import { useNavigate } from "react-router-dom";

export const listingDataContext = createContext();

function ListingContext({ children }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [frontEndImage1, setFrontEndImage1] = useState(null);
  const [frontEndImage2, setFrontEndImage2] = useState(null);
  const [frontEndImage3, setFrontEndImage3] = useState(null);
  const [backEndImage1, setBackEndImage1] = useState(null);
  const [backEndImage2, setBackEndImage2] = useState(null);
  const [backEndImage3, setBackEndImage3] = useState(null);
  const [rent, setRent] = useState("");
  const [city, setCity] = useState("");
  const [landmark, setLandmark] = useState("");
  const [category, setCategory] = useState("");
  const [adding, setAdding] = useState(false);
    const [updating, setUpdating] = useState(false);
    const[deleting,setDeleting]=useState(false)
  let [listingData, setListingData] = useState([]);
  let [newListingData, setNewListingData] = useState([]); // ✅ this was missing
  const [selectedListing, setSelectedListing] = useState(null);


  const { serverUrl } = useContext(AuthDataContext);
  const navigate = useNavigate();

  const handleAddListing = async () => {
    setAdding(true);
    try {
      let formData = new FormData();
      formData.append("title", title);
      formData.append("image1", backEndImage1);
      formData.append("image2", backEndImage2);
      formData.append("image3", backEndImage3);
      formData.append("description", description);
      formData.append("rent", rent);
      formData.append("city", city);
      formData.append("landMark", landmark);
      formData.append("category", category);

      let result = await axios.post(`${serverUrl}/api/listing/add`, formData, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });
      setAdding(false);

      console.log("✅ Listing added successfully:", result.data);

      // reset fields
      setTitle("");
      setDescription("");
      setFrontEndImage1(null);
      setFrontEndImage2(null);
      setFrontEndImage3(null);
      setBackEndImage1(null);
      setBackEndImage2(null);
      setBackEndImage3(null);
      setRent("");
      setCity("");
      setLandmark("");
      setCategory("");

      navigate("/");
    } catch (err) {
      setAdding(false);
      console.error("❌ Error adding listing:", err.response?.data || err.message);
    }
  };

const handleViewCard = async (id) => {
  try {
    let result = await axios.get(
      serverUrl + `/api/listing/findlistingbyid/${id}`,
      { withCredentials: true }
    );

    setSelectedListing(result.data);
    navigate("/viewcard")
  } catch (error) {
    console.log(error);
  }
};


  const getListing = async () => {
    try {
      let result = await axios.get(serverUrl + "/api/listing/get", {
        withCredentials: true,
      });
      setListingData(result.data);
      setNewListingData(result.data); // ✅ initialize filtered data
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getListing();
  }, [adding,updating,deleting]);

  const value = {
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
    setAdding, adding,
    listingData, setListingData,
    newListingData, setNewListingData, // ✅ FIX added here
    getListing,
    handleViewCard,
    selectedListing, setSelectedListing,
    updating, setUpdating,
    deleting,setDeleting
  };

  return (
    <listingDataContext.Provider value={value}>
      {children}
    </listingDataContext.Provider>
  );
}

export default ListingContext;


