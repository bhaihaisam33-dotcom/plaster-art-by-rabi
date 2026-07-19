import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import ScrollToTop from "../components/ScrollToTop.jsx";
import WhatsAppButton from "../components/WhatsAppButton.jsx";
import MobileTabBar from "../components/MobileTabBar.jsx";
import useTrackVisit from "../hooks/useTrackVisit.js";

// Wraps every customer-facing page (Home, Shop, Cart, Dashboard, etc.)
// with the public Navbar + Footer. The admin panel uses AdminLayout
// instead, so it never shows the storefront chrome.
const PublicLayout = () => {
  useTrackVisit();

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 pb-16 md:pb-0">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileTabBar />
    </div>
  );
};

export default PublicLayout;
