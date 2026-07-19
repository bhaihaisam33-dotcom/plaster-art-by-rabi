// Builds a real wa.me deep link. Opening it launches the customer's own
// WhatsApp (app or web) with the message pre-filled — they just tap Send.
// This is the only way to "order via WhatsApp" without a paid, Meta-verified
// WhatsApp Business API integration, but the message that goes out is a
// genuine WhatsApp message sent from the customer's real account, not a
// simulated one.
const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "923267498636";

export const buildWhatsAppLink = (message) => {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
};

export const openWhatsApp = (message) => {
  window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
};
