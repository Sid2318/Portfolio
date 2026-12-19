import { createContext } from "react";

// Holds the single global Lenis instance (created in App) so nested
// scroll-driven components (e.g. ScrollStack) can sync to the exact same
// scroll frame instead of listening to the browser's native scroll event.
export const LenisContext = createContext(null);
