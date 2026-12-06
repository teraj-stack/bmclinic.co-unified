// Single source of truth for NAP (Name, Address, Phone) — used in JSON-LD,
// footer i meta w całej aplikacji. Zaktualizowane 2026-07-01: przeniesienie
// świadczeń do Kliniki Promedian, ul. Wójcickiego 4, Warszawa Bielany.

import { SITE_URL } from "./seo";

export const CLINIC_NAP = {
  legalName: "Bujok Medical",
  clinicName: "Klinika Promedian",
  street: "ul. Wójcickiego 4",
  streetAddress: "Wójcickiego 4",
  postalCode: "01-938",
  city: "Warszawa",
  district: "Bielany",
  region: "mazowieckie",
  country: "PL",
  countryName: "Polska",
} as const;

export const CLINIC_ADDRESS_JSONLD = {
  "@type": "PostalAddress",
  streetAddress: CLINIC_NAP.streetAddress,
  addressLocality: CLINIC_NAP.city,
  addressRegion: CLINIC_NAP.region,
  postalCode: CLINIC_NAP.postalCode,
  addressCountry: CLINIC_NAP.country,
} as const;

// Pełny wiersz adresu do stopki / meta.
export const CLINIC_ADDRESS_LINE = `${CLINIC_NAP.clinicName}, ${CLINIC_NAP.street}, ${CLINIC_NAP.postalCode} ${CLINIC_NAP.city} (${CLINIC_NAP.district})`;

// Skrócony wariant do np. og:description.
export const CLINIC_ADDRESS_SHORT = `${CLINIC_NAP.street}, ${CLINIC_NAP.city} ${CLINIC_NAP.district}`;

// Węzeł MedicalClinic do wpięcia w @graph w __root.tsx.
export const CLINIC_MEDICAL_JSONLD = {
  "@type": "MedicalClinic",
  "@id": `${SITE_URL}/#clinic`,
  name: CLINIC_NAP.clinicName,
  alternateName: CLINIC_NAP.legalName,
  url: SITE_URL,
  address: CLINIC_ADDRESS_JSONLD,
  areaServed: [
    { "@type": "City", name: CLINIC_NAP.city },
    { "@type": "AdministrativeArea", name: `${CLINIC_NAP.city} ${CLINIC_NAP.district}` },
  ],
  parentOrganization: { "@id": `${SITE_URL}/#organization` },
} as const;
