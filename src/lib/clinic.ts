export const clinic = {
  name: "Dra. Andreina Dawila",
  phone: "5566999221437",
  displayPhone: "(66) 99922-1437",
  instagram: "draandreinadawila",
  address: "R. das Caviúnas, 1884 - St. Comercial, Sinop - MT, 78550-099.",
};

export function whatsappUrl(treatment?: string) {
  const message = treatment
    ? `Olá, tenho interesse em ${treatment} e gostaria de agendar uma avaliação com a Dra. Andreina Dawila.`
    : "Olá, gostaria de agendar uma avaliação com a Dra. Andreina Dawila.";
  return `https://wa.me/${clinic.phone}?text=${encodeURIComponent(message)}`;
}

export function interestWhatsappUrl({
  name,
  treatment,
  city,
}: {
  name: string;
  treatment: string;
  city: string;
}) {
  const message = [
    `Olá, meu nome é ${name.trim()}.`,
    city.trim() ? `Sou de ${city.trim()}.` : "",
    treatment === "Quero entender as possibilidades"
      ? "Gostaria de conhecer as possibilidades de tratamento e agendar uma avaliação com a Dra. Andreina Dawila."
      : `Tenho interesse em ${treatment} e gostaria de agendar uma avaliação com a Dra. Andreina Dawila.`,
  ]
    .filter(Boolean)
    .join(" ");
  return `https://wa.me/${clinic.phone}?text=${encodeURIComponent(message)}`;
}

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(clinic.address)}`;
export const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(clinic.address)}&output=embed`;
export const instagramUrl = `https://www.instagram.com/${clinic.instagram}/`;
export const googleReviewsUrl = "https://share.google/D3Nxgkb1WO0Tia06N";
