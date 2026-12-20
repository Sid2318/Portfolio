import { createContext, useContext } from "react";

// Holds { role, roleConfig, setRole } for the whole portfolio view.
export const RoleContext = createContext(null);

export const useRoleContext = () => {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRoleContext must be used within RoleContext");
  return ctx;
};
