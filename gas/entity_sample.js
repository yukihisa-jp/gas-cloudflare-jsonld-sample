
function doGet(e) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@id": "https://example.com/#business",
    "@type": "Store",

    "name": "Example Business",
    "url": "https://example.com/",
    "mainEntityOfPage": "https://example.com/",
    "publishingPrinciples": "https://example.com/about",

    "foundingDate": "2000-01-01",

    "telephone": "000-0000-0000",
    "image": "https://example.com/image.jpg",

    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Example Street",
      "addressLocality": "Example City",
      "addressRegion": "Example Region",
      "postalCode": "00000",
      "addressCountry": "Example Country"
    },

    "description": "Example data for demonstrating JSON-LD structure.",

    "sameAs": [
      "https://example.com/profile",
      "https://example.com/social"
    ],

    "knowsAbout": [
      "Business",
      "Customer Service",
      "Information"
    ],

    "subjectOf": {
      "@type": "CreativeWork",
      "name": "Example Article",
      "url": "https://example.com/article"
    },

    "hasCredential": {
      "@type": "EducationalOccupationalCredential",
      "name": "Example Credential"
    },

    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    },

    "member": {
      "@type": "Person",
      "name": "Example Person",
      "worksFor": {
        "@id": "https://example.com/#business"
      },
      "alumniOf": {
        "@type": "EducationalOrganization",
        "name": "Example Institution"
      }
    },

    "event": {
      "@type": "Event",
      "name": "Example Event",
      "url": "https://example.com/event"
    },

    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Example Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Example Service"
          }
        }
      ]
    }
  };

  return ContentService
    .createTextOutput(JSON.stringify(jsonLd, null, 2))
    .setMimeType(ContentService.MimeType.JSON);
}
