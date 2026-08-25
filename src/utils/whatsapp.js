// Helper for generating formatted WhatsApp booking links

export const PRIMARY_PHONE = "+919486182945";
export const DISPLAY_PHONE = "+91 94861 82945";
export const SECONDARY_PHONE = "+91 98422 41108";
export const EMAIL_ADDRESS = "booking@magadheeratours.com";
export const OFFICE_ADDRESS = "42, New Scheme Road, Near New Bus Stand, Pollachi, Tamil Nadu - 642001";

export function getWhatsAppLink({
  serviceType = "Tour Package",
  destination = "Valparai / Pollachi",
  travelDate = "",
  passengers = "2-4",
  vehicle = "Innova Crysta / Dzire",
  pickupLocation = "Pollachi / Coimbatore",
  customMessage = ""
}) {
  let message = `*✨ New Booking Inquiry - Magadheera Tours & Travels, Pollachi ✨*\n\n`;
  message += `📍 *Trip Type:* ${serviceType}\n`;
  message += `🎯 *Destination / Package:* ${destination}\n`;
  if (pickupLocation) message += `🚗 *Pickup Location:* ${pickupLocation}\n`;
  if (travelDate) message += `📅 *Travel Date:* ${travelDate}\n`;
  if (passengers) message += `👥 *Number of Persons:* ${passengers}\n`;
  if (vehicle) message += `🚘 *Preferred Cab:* ${vehicle}\n`;
  if (customMessage) message += `💬 *Additional Note:* ${customMessage}\n\n`;
  message += `_Please share the best quote and cab availability._`;

  const encoded = encodeURIComponent(message);
  return `https://wa.me/919486182945?text=${encoded}`;
}

export function getDirectCallLink(phone = PRIMARY_PHONE) {
  return `tel:${phone.replace(/\s+/g, '')}`;
}
