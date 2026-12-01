import { describe, expect, it } from "vitest";
import {
  clinic,
  directionsUrl,
  googleReviewsUrl,
  instagramUrl,
  interestWhatsappUrl,
  mapUrl,
  whatsappUrl,
} from "@/lib/clinic";

describe("Clinic contact", () => {
  it("links to the Instagram profile supplied by the clinic", () => {
    expect(clinic.instagram).toBe("draandreinadawila");
    expect(instagramUrl).toBe("https://www.instagram.com/draandreinadawila/");
    expect(googleReviewsUrl).toBe("https://share.google/D3Nxgkb1WO0Tia06N");
  });
  it("directs appointments to the provided WhatsApp number and message", () => {
    const url = new URL(whatsappUrl());
    expect(url.origin + url.pathname).toBe("https://wa.me/5566999221437");
    expect(url.searchParams.get("text")).toBe(
      "Olá, gostaria de agendar uma avaliação com a Dra. Andreina Dawila.",
    );
  });
  it.each(["Estética Dental", "Harmonização Facial", "Planejamento Full Face"])(
    "personalizes the interest message for %s",
    (treatment) => {
      expect(new URL(whatsappUrl(treatment)).searchParams.get("text")).toBe(
        `Olá, tenho interesse em ${treatment} e gostaria de agendar uma avaliação com a Dra. Andreina Dawila.`,
      );
    },
  );
  it("uses the supplied address for both map and directions", () => {
    expect(clinic.address).toBe("R. das Caviúnas, 1884 - St. Comercial, Sinop - MT, 78550-099.");
    expect(new URL(directionsUrl).searchParams.get("destination")).toBe(clinic.address);
    expect(new URL(mapUrl).searchParams.get("q")).toBe(clinic.address);
  });
  it("sends the interest form to the same clinic with the provided details", () => {
    const url = new URL(
      interestWhatsappUrl({
        name: " Maria Silva ",
        treatment: "Harmonização Facial",
        city: " Sinop ",
      }),
    );
    expect(url.origin + url.pathname).toBe("https://wa.me/5566999221437");
    expect(url.searchParams.get("text")).toBe(
      "Olá, meu nome é Maria Silva. Sou de Sinop. Tenho interesse em Harmonização Facial e gostaria de agendar uma avaliação com a Dra. Andreina Dawila.",
    );
  });
  it("supports an undecided patient without requiring a city", () => {
    const url = new URL(
      interestWhatsappUrl({
        name: "Ana",
        treatment: "Quero entender as possibilidades",
        city: " ",
      }),
    );
    expect(url.searchParams.get("text")).toBe(
      "Olá, meu nome é Ana. Gostaria de conhecer as possibilidades de tratamento e agendar uma avaliação com a Dra. Andreina Dawila.",
    );
  });
});
