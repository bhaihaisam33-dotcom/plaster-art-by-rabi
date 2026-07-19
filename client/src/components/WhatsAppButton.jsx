import { FaWhatsapp } from "react-icons/fa";
import { openWhatsApp } from "../utils/whatsapp.js";

// Floating, sitewide WhatsApp button — always-on, easy way for a less
// tech-savvy customer to just ask a question or order directly by chat
// instead of navigating the full checkout flow.
const WhatsAppButton = () => {
  const handleClick = () => {
    openWhatsApp("Hi! I'd like to ask about a piece from Plaster Art by Rabi.");
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-20 right-5 md:bottom-6 md:right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white shadow-relief-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-transform duration-200"
    >
      <FaWhatsapp size={28} />
    </button>
  );
};

export default WhatsAppButton;
