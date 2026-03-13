const SITE_URL = "https://www.clickeon.com";

interface PageMeta {
  title: string;
  description: string;
  ogImage?: string;
  canonical?: string;
}

const routeMeta: Record<string, PageMeta> = {
  "/": {
    title: "Clickeon | Fintech Marketing Agency — Forex & Crypto Specialists",
    description:
      "Clickeon is a fintech marketing agency specializing in Forex and Crypto. We deliver ROI-driven SEO, media buying, martech, and PR for brokers and exchanges across 30+ countries.",
  },
  "/about": {
    title: "About Clickeon | Fintech Marketing Experts Since 2022",
    description:
      "Learn about Clickeon — a Dubai-based fintech marketing agency built by industry veterans. We combine data science, martech, and aggressive scaling to grow Forex and Crypto brands globally.",
  },
  "/services": {
    title: "Fintech Marketing Services | SEO, Media Buying, Martech & PR — Clickeon",
    description:
      "Explore Clickeon's fintech marketing services: Fintech SEO, precision media buying, custom martech stacks, and strategic PR management for Forex and Crypto brands.",
  },
  "/case-studies": {
    title: "Case Studies | Proven Fintech Marketing Results — Clickeon",
    description:
      "See how Clickeon scales global fintech brands. Case studies featuring Forex broker growth, SEA expansion, LATAM market entry, and data-driven marketing results.",
  },
  "/contact": {
    title: "Contact Clickeon | Book a Fintech Marketing Strategy Call",
    description:
      "Get in touch with Clickeon for a GTM strategy consultation. We help Forex and Crypto brands scale with institutional-grade marketing precision.",
  },
  "/join-team": {
    title: "Careers at Clickeon | Join Our Fintech Marketing Team",
    description:
      "Join Clickeon's team of fintech marketing specialists in Dubai. We're hiring experts in SEO, paid media, martech, and PR for the Forex and Crypto industry.",
  },
  "/privacy": {
    title: "Privacy Policy — Clickeon",
    description:
      "Clickeon's privacy policy. Learn how we collect, use, and protect your personal data.",
  },
  "/terms": {
    title: "Terms of Service — Clickeon",
    description:
      "Clickeon's terms of service. Read our terms and conditions for using our website and services.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Clickeon",
  description:
    "Fintech marketing agency specializing in Forex and Crypto. ROI-driven SEO, media buying, martech, and PR for brokers and exchanges across 30+ countries.",
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  image: `${SITE_URL}/og-image.png`,
  telephone: "",
  email: "sales@clickeon.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "The One Tower, Sheikh Zayed Rd, Barsha Heights",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  foundingDate: "2022",
  areaServed: {
    "@type": "GeoCircle",
    geoMidpoint: { "@type": "GeoCoordinates", latitude: 25.1, longitude: 55.2 },
    geoRadius: "10000 km",
  },
  knowsAbout: [
    "Forex Marketing",
    "Crypto Marketing",
    "Fintech SEO",
    "Media Buying",
    "Marketing Technology",
    "Public Relations",
  ],
  sameAs: ["https://www.linkedin.com/company/clickeon"],
};

function getMetaForPath(urlPath: string): PageMeta {
  const cleanPath = urlPath.split("?")[0].split("#")[0];

  if (routeMeta[cleanPath]) {
    return routeMeta[cleanPath];
  }

  if (cleanPath.startsWith("/guides/")) {
    return {
      title: "Free Fintech Marketing Guide — Clickeon",
      description:
        "Download Clickeon's free fintech marketing guide. Expert strategies for scaling Forex and Crypto brands with SEO, paid media, and martech.",
    };
  }

  return routeMeta["/"];
}

export function injectSeoMeta(html: string, urlPath: string): string {
  const meta = getMetaForPath(urlPath);
  const canonical = meta.canonical || `${SITE_URL}${urlPath === "/" ? "" : urlPath}`;
  const ogImage = meta.ogImage || `${SITE_URL}/og-image.png`;

  let result = html;

  result = result.replace(
    /<title>[^<]*<\/title>/,
    `<title>${meta.title}</title>`
  );

  result = result.replace(
    /<meta name="description"[^>]*\/>/,
    `<meta name="description" content="${meta.description}" />`
  );

  result = result.replace(
    /<link rel="canonical"[^>]*\/>/,
    `<link rel="canonical" href="${canonical}" />`
  );

  result = result.replace(
    /<meta property="og:title"[^>]*\/>/,
    `<meta property="og:title" content="${meta.title}" />`
  );
  result = result.replace(
    /<meta property="og:description"[^>]*\/>/,
    `<meta property="og:description" content="${meta.description}" />`
  );
  result = result.replace(
    /<meta property="og:url"[^>]*\/>/,
    `<meta property="og:url" content="${canonical}" />`
  );
  result = result.replace(
    /<meta property="og:image"[^>]*\/>/,
    `<meta property="og:image" content="${ogImage}" />`
  );

  result = result.replace(
    /<meta name="twitter:title"[^>]*\/>/,
    `<meta name="twitter:title" content="${meta.title}" />`
  );
  result = result.replace(
    /<meta name="twitter:description"[^>]*\/>/,
    `<meta name="twitter:description" content="${meta.description}" />`
  );
  result = result.replace(
    /<meta name="twitter:image"[^>]*\/>/,
    `<meta name="twitter:image" content="${ogImage}" />`
  );

  const jsonLd = `<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`;
  result = result.replace("</head>", `${jsonLd}\n  </head>`);

  return result;
}
