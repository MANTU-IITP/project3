import React, { useState, useContext } from "react";
import axios from "axios";
import { AuthDataContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { userDataContext } from "../context/UserContext";

function SignUp() {
  const { serverUrl } = useContext(AuthDataContext);
  const { setUserData, getCurrentUser } = useContext(userDataContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ name: "", email: "", password: "" });


  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
   
    e.preventDefault();
    try {
      const res = await axios.post(`${serverUrl}/api/auth/signup`, formData, { withCredentials: true });
     
      if (res.data.success) {
        // update context
        setUserData(res.data.user);

        // 👇 force fetch user again so Navbar gets updated immediately
        await getCurrentUser();

        // redirect to home
        navigate("/");
      } else {
        alert(res.data.message || "Signup failed");
      }
    } catch (error) {
       
      console.error(error.response?.data || error.message);
      alert("Signup failed ❌");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 relative">
        <button onClick={() => navigate(-1)} className="absolute top-4 left-4 text-gray-600 hover:text-gray-900">
          <FiArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-bold text-red-500 text-center mb-6">airbnb</h1>
        <h2 className="text-xl font-semibold text-gray-700 text-center mb-4">Sign up and start your journey</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="name" placeholder="Full name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"/>
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"/>
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"/>
          <button type="submit" className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition">Continue</button>
        </form>
      </div>
    </div>
  );
}

export default SignUp;


