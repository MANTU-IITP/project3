import React, { createContext, useState } from "react";

// Create Context
export const AuthDataContext = createContext();

// Provider Component
function AuthContext({ children }) {
  const serverUrl = "http://localhost:3000";
  let [loading,setLoading]=useState(false)

  const value = {
    serverUrl,
   loading,setLoading
  };

  return (
    <AuthDataContext.Provider value={value}>
      {children}
    </AuthDataContext.Provider>
  );
}

export default AuthContext;
