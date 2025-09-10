import React, { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import ListingPage1 from "./pages/ListingPage1";
import ListingPage2 from "./pages/ListingPage2";
import ListingPage3 from "./pages/ListingPage3";
import { userDataContext } from "./context/UserContext";
import MyListing from "./pages/MyListing";
import ViewCard from "./pages/ViewCard";

function App() {
  let { userData } = useContext(userDataContext);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route
        path="/listingpage1"
        element={userData ? <ListingPage1 /> : <Navigate to="/" />}
      />
      <Route
        path="/listingpage2"
        element={userData ? <ListingPage2 /> : <Navigate to="/" />}
      />
      <Route
        path="/listingpage3"
        element={userData ? <ListingPage3 /> : <Navigate to="/" />}
      />

      <Route
        path="/mylisting"
        element={userData ? <MyListing /> : <Navigate to="/" />}
      />

       <Route
        path="/viewcard"
        element={userData ? <ViewCard /> : <Navigate to="/" />}
      />
    </Routes>
  );
}

export default App;


