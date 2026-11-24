export const clinic = {
  name: "Dra. Andreina Dawila",
  phone: "5566999221437",
  displayPhone: "(66) 99922-1437",
  address: "R. das Caviúnas, 1884 - St. Comercial, Sinop - MT, 78550-099.",
};

export function whatsappUrl(treatment?: string) {
  const message = treatment
    ? `Olá, tenho interesse em ${treatment} e gostaria de agendar uma avaliação com a Dra. Andreina Dawila.`
    : "Olá, gostaria de agendar uma avaliação com a Dra. Andreina Dawila.";
  return `https://wa.me/${clinic.phone}?text=${encodeURIComponent(message)}`;
}

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(clinic.address)}`;
export const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(clinic.address)}&output=embed`;