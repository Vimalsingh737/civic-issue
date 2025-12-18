// src/context/AuthFlowContext.jsx
import React, { createContext, useContext, useState } from "react";

export const AuthFlowContext = createContext();

export const AuthFlowProvider = ({ children }) => {
  const [flowData, setFlowData] = useState(null); // for multi-step auth flows

  return (
    <AuthFlowContext.Provider value={{ flowData, setFlowData }}>
      {children}
    </AuthFlowContext.Provider>
  );
};

// Custom hook to access AuthFlowContext easily
export const useAuthFlow = () => useContext(AuthFlowContext);
