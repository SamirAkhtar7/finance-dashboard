import React, { createContext, useContext, useState, useEffect } from "react";
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from "../hooks/api";

const RoleContext = createContext(null);

export const RoleProvider = ({ children }) => {
  const [role, setRole] = useState(
    loadFromStorage(STORAGE_KEYS.ROLE, "viewer"),
  );
  useEffect(() => saveToStorage(STORAGE_KEYS.ROLE, role), [role]);
  return (
    <RoleContext.Provider value={{ role, setRole }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used within RoleProvider");
  return ctx;
};

export default RoleContext;
