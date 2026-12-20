import { useCallback, useEffect, useState } from "react";
import { isValidRole } from "./content/roles";

const readRoleFromUrl = () => {
  const params = new URLSearchParams(window.location.search);
  const r = params.get("role");
  return isValidRole(r) ? r : null;
};

// Manages the active role via the ?role= query param.
// role === null  => show the landing chooser.
export function useRole() {
  const [role, setRoleState] = useState(() => readRoleFromUrl());

  // Keep in sync with browser back/forward navigation.
  useEffect(() => {
    const onPop = () => setRoleState(readRoleFromUrl());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const setRole = useCallback((next) => {
    const url = new URL(window.location.href);
    if (next && isValidRole(next)) {
      url.searchParams.set("role", next);
    } else {
      url.searchParams.delete("role");
    }
    window.history.pushState({}, "", url);
    setRoleState(next && isValidRole(next) ? next : null);
    window.scrollTo(0, 0);
  }, []);

  return { role, setRole };
}
