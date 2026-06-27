export default function StructuredData() {
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "HomeAndConstructionBusiness",
      name: "Construcții Premium",
      description:
        "Firmă de construcții specializată în case la cheie, renovări, fațade, acoperișuri și amenajări interioare.",
      url: "https://constructii-premium.ro",
      logo: "https://constructii-premium.ro/favicon.png",
      image: "https://constructii-premium.ro/og-image.png",
      telephone: "+40722123456",
      email: "contact@constructii-premium.ro",
      address: {
        "@type": "PostalAddress",
        addressLocality: "București",
        addressCountry: "RO",
      },
      areaServed: {
        "@type": "Country",
        name: "România",
      },
      serviceType: [
        "Case la cheie",
        "Renovări",
        "Fațade termice",
        "Acoperișuri",
        "Amenajări interioare",
      ],
    };
  
    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
    );
  }