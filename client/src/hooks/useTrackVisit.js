import { useEffect } from "react";
import api from "../services/api.js";

const STORAGE_KEY = "par_visit_tracked";

// Fires once per browser session (not on every page navigation) so the
// admin's "site visits" count reflects actual visitors, not page hops.
const useTrackVisit = () => {
  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    sessionStorage.setItem(STORAGE_KEY, "1");
    api.post("/analytics/track", { path: window.location.pathname }).catch(() => {});
  }, []);
};

export default useTrackVisit;
