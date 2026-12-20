import { useCallback, useEffect, useState } from "react";
import { isValidRole, DEFAULT_ROLE } from "./content/roles";

// Bare URL (no / invalid ?role=) silently falls back to the default role,
// so visitors never see that a second version exists. The owner opens the
// other version via ?role=<key> directly.
const readRoleFromUrl = () => {
  const params = new URLSearchParams(window.location.search);
  const r = params.get("role");
  return isValidRole(r) ? r : DEFAULT_ROLE;
};

// Manages the active role via the ?role= query param.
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
