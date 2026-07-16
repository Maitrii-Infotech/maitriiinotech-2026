export const SITE_URL = "https://maitrii.vercel.app";
export const SITE_NAME = "Maitrii Infotech";

export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  legalName: "Maitrii Infotech Pvt. Ltd.",
  url: SITE_URL,
  logo: `${SITE_URL}/maitrii-infotech-logo.svg`,
  image: `${SITE_URL}/maitrii-infotech-logo.svg`,
  email: "utkarsh@maitriiinfotech.com",
  telephone: "+91-77920-77777",
  address: {
    "@type": "PostalAddress",
    streetAddress: "11/70 Madhyam Marg, Mansarovar",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    postalCode: "302020",
    addressCountry: "IN",
  },
  sameAs: [
    "https://x.com/maitriiinfotech",
    "https://www.instagram.com/maitrii_infotech/",
    "https://www.linkedin.com/company/maitrii-infotech-solutions-private-limited/",
  ],
};

export const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  publisher: { "@id": `${SITE_URL}/#organization` },
};
