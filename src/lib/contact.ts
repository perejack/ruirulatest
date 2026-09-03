export const PHONE_NUMBER = "+254739592186";
export const PHONE_DISPLAY = "+254 739 592 186";
export const WHATSAPP_NUMBER = "254739592186";

export const formatKsh = (n: number) =>
  `Ksh ${n.toLocaleString("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const buildWhatsAppLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const callLink = `tel:${PHONE_NUMBER}`;
