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

const routeContent: Record<string, string> = {
  "/": `
    <h1>Data-Driven Growth for Fintech</h1>
    <p>We scale Forex, Crypto, and Fintech brands with aggressive, ROI-focused marketing strategies. Clickeon is a fintech marketing agency that combines data science, martech, and institutional precision to deliver measurable results.</p>
    <h2>Our Numbers</h2>
    <ul>
      <li>100+ Trading Sites Analyzed</li>
      <li>50+ Forex and Crypto Clients</li>
      <li>30+ Countries Served Globally</li>
      <li>10+ AI Tools Deployed</li>
      <li>$20M+ Media Budget Managed</li>
      <li>15+ Years of Combined Experience</li>
    </ul>
    <h2>The Clickeon Growth Engine</h2>
    <p>The more engines running, the faster every channel grows. Advisory services provide strategy and infrastructure. Execution engines activate one, two, or all three — they compound.</p>
    <h3>Advisory Services</h3>
    <ul>
      <li>GTM Strategy — Market entry sequencing, channel strategy, competitive positioning, go-to-market roadmap</li>
      <li>Martech and Attribution — Custom technology stack architecture, CRM integration, tracking, automation</li>
    </ul>
    <h3>Execution Engines</h3>
    <ul>
      <li>Engine 01: Paid Media — Performance acquisition across Google, Meta and programmatic</li>
      <li>Engine 02: AI and SEO — Own the conversation in Google, ChatGPT, Perplexity</li>
      <li>Engine 03: PR and Distribution — Owned publisher network with 300K+ monthly high-intent readers</li>
    </ul>
    <h2>Our Services</h2>
    <ul>
      <li><a href="/services#fintech-seo">Fintech SEO</a> — Dominate search rankings in competitive forex and crypto verticals</li>
      <li><a href="/services#media-buying">Media Buying</a> — Precision-targeted paid media campaigns across Google, Meta, and programmatic networks</li>
      <li><a href="/services#martech">Martech</a> — Custom marketing technology stacks that automate, track, and optimize every touchpoint</li>
      <li><a href="/services#pr-management">PR Management</a> — Strategic media placement across tier-1 fintech publications</li>
    </ul>
    <h2>Exclusive Publisher Network</h2>
    <p>Our in-house SEO team builds and manages a portfolio of high-authority financial websites. Each site captures high-intent traffic from Organic Search and LLMs, delivering qualified audiences directly to our clients. +15 additional premium sites in our network.</p>
    <h2>Velocity Meets Strategy</h2>
    <p>In the financial sector, marketing is about speed and precision. We help you scale fast and capture market share while others are still planning. Our data-centric approach ensures every campaign is tracked, optimized, and pushed to the limit, delivering measurable ROI and explosive growth.</p>
    <h3>Our Expertise</h3>
    <ul>
      <li>Forex Brokers</li>
      <li>Crypto Exchanges</li>
      <li>Payment Gateways</li>
      <li>Wealth Tech</li>
      <li>Neobanks</li>
    </ul>
    <nav>
      <a href="/services">View Services</a>
      <a href="/case-studies">View Case Studies</a>
      <a href="/contact">Get Your Strategy</a>
      <a href="/about">About Clickeon</a>
    </nav>
  `,
  "/about": `
    <h1>Our Story — About Clickeon</h1>
    <p>From our founding in 2022 to becoming the specialized FinTech marketing experts we are today, discover the journey of Clickeon. We are a Dubai-based fintech marketing agency built by industry veterans.</p>
    <h2>Our Timeline</h2>
    <ul>
      <li>2022 Jan — Company Launch: Founded and kicked off Clickeon's mission to drive ROI for trading platforms.</li>
      <li>2022 Apr — Strategic Expansion: Expanded our reach to support global Forex brokers with compliant marketing.</li>
      <li>2023 Dec — Tech Integration: Launched our first suite of custom AI tools for fintech data analysis.</li>
      <li>2024 Feb — Global Recognition: Recognized as a leading specialized agency for the Crypto sector.</li>
      <li>2025 May — Advanced Scaling: Reached a milestone of $20M+ in managed ad spend for our partners.</li>
    </ul>
    <h2>Our Values</h2>
    <h3>ROI-Focused</h3>
    <p>Every marketing initiative is designed with clear KPIs and return-on-investment metrics. We're obsessed with measurable results.</p>
    <h3>Data-Driven</h3>
    <p>We make decisions based on comprehensive data analysis. Our strategies evolve continuously based on performance insights.</p>
    <h3>Market Agility</h3>
    <p>We move at the speed of the markets. Our strategies are built for rapid adaptation and capturing fleeting opportunities.</p>
    <nav>
      <a href="/services">Our Services</a>
      <a href="/case-studies">Case Studies</a>
      <a href="/contact">Contact Us</a>
    </nav>
  `,
  "/services": `
    <h1>Fintech Marketing Services</h1>
    <h2>The Clickeon Growth Engine</h2>
    <p>The more engines running, the faster every channel grows. Advisory services provide strategy and infrastructure — the thinking layer. Execution engines activate one, two, or all three — they compound.</p>
    <h3>Advisory Services</h3>
    <ul>
      <li>GTM Strategy — Market entry sequencing, channel strategy, competitive positioning, go-to-market roadmap</li>
      <li>Martech and Attribution — Custom technology stack architecture, CRM integration, tracking and attribution, automation</li>
    </ul>
    <h3>Execution Engines</h3>
    <ul>
      <li>Engine 01: Paid Media — Performance acquisition across Google, Meta and programmatic. Campaign management, audience targeting, creative assets, AI video, budget optimisation.</li>
      <li>Engine 02: AI and SEO — Own the conversation in Google, ChatGPT, Perplexity. Technical SEO, AI/LLM citation visibility, content strategy, competitor benchmarking.</li>
      <li>Engine 03: PR and Distribution — Our owned publisher network with 300K+ monthly high-intent readers. Branded placements, product reviews, SEO-optimised PR content, backlink infrastructure.</li>
    </ul>
    <p>Specialized marketing solutions engineered for the financial technology sector. Each service is built on deep market knowledge, institutional-grade data, and a relentless focus on measurable ROI.</p>
    <h2>Fintech SEO — Dominate Search Results in Financial Markets</h2>
    <p>We build E-E-A-T compliant SEO strategies specifically for regulated financial brands. Our approach targets high-value keywords that drive qualified traffic — traders, investors, and decision-makers actively searching for financial products and services.</p>
    <ul>
      <li>Technical SEO audits and architecture optimization</li>
      <li>High-intent keyword strategy for financial verticals</li>
      <li>E-E-A-T content creation and authority building</li>
      <li>Link acquisition from trusted financial publications</li>
      <li>LLM visibility and AI search optimization</li>
      <li>Monthly performance reporting and strategy iteration</li>
    </ul>
    <h2>Media Buying — High-ROI Paid Campaigns for Financial Brands</h2>
    <p>We navigate the complexities of financial advertising across Google, Meta, programmatic networks, and niche financial platforms. Our media buying strategies are engineered for maximum ROI, with deep expertise in the compliance requirements unique to Forex, Crypto, and Fintech advertising.</p>
    <ul>
      <li>Google Ads and Microsoft Ads campaign management</li>
      <li>Meta and social media paid advertising</li>
      <li>Programmatic and native ad placements</li>
      <li>Financial compliance ad copy and creative</li>
      <li>Multi-geo campaign targeting and localization</li>
      <li>Attribution modeling and budget optimization</li>
    </ul>
    <h2>Martech — Streamline Your Funnel with Smart Technology</h2>
    <p>We implement, integrate, and optimize the marketing technology stack that powers your growth. From CRM setup to attribution tracking and marketing automation, we ensure your tools work together to convert leads into depositing clients at scale.</p>
    <ul>
      <li>CRM implementation and optimization</li>
      <li>Marketing automation workflows</li>
      <li>Attribution tracking and analytics setup</li>
      <li>Conversion rate optimization (CRO)</li>
      <li>Lead scoring and segmentation</li>
      <li>Data pipeline and reporting dashboards</li>
    </ul>
    <h2>PR Management — Authority Building Through Strategic Placements</h2>
    <p>Leverage our exclusive publisher network and direct relationships with financial media outlets to secure high-impact placements. We manage your brand's presence across dozens of trusted financial news sites, driving authority, trust signals, and qualified referral traffic.</p>
    <ul>
      <li>Sponsored content on financial news sites</li>
      <li>Press release distribution to financial media</li>
      <li>Exclusive publisher network access</li>
      <li>Brand mention monitoring and management</li>
      <li>Thought leadership placement strategy</li>
      <li>Backlink acquisition from high-DA financial sites</li>
    </ul>
    <h2>Our Process</h2>
    <ol>
      <li>Audit and Discovery — We analyze your current position, competitors, and market opportunities.</li>
      <li>Strategy and Planning — We build a custom roadmap tailored to your goals, budget, and target markets.</li>
      <li>Execution and Optimization — We launch, monitor, and continuously optimize campaigns for maximum ROI.</li>
      <li>Scaling and Growth — We identify new opportunities and scale winning strategies across markets.</li>
    </ol>
    <nav>
      <a href="/contact">Book A Strategy Call</a>
      <a href="/case-studies">View Case Studies</a>
    </nav>
  `,
  "/case-studies": `
    <h1>Institutional Results — Case Studies</h1>
    <p>Real-world success stories of how we scale global fintech brands through aggressive marketing, technical precision, and market expertise.</p>
    <h2>Exness</h2>
    <p>We transformed their digital operations into a high-performance profit center. By architecting a custom martech stack and deploying precision-targeted paid media, we successfully scaled their footprint across the SEA region, delivering a holistic, automated marketing engine that continues to drive internal growth.</p>
    <ul><li>Digital Dept Profitability</li><li>SEA Regional Dominance</li><li>Holistic Marketing Engine</li></ul>
    <h2>Forex Broker 1 (NDA)</h2>
    <p>Orchestrated a comprehensive market entry strategy for the UAE. Our team led the full brand elevation, high-conversion site redesign, and the implementation of advanced marketing automations — ensuring this forex broker achieved a seamless and rapid scale-up in a highly competitive financial hub.</p>
    <ul><li>Successful UAE Entry</li><li>Brand Authority</li><li>Automated Scalability</li></ul>
    <h2>Forex Broker 2 (NDA)</h2>
    <p>Executed an aggressive GTM strategy focused on profitable scaling within Southeast Asia. By optimizing paid media allocation and refining audience targeting, we enabled this forex broker to capture significant market share while maintaining institutional-grade ROI metrics.</p>
    <ul><li>Profitable Market Scaling</li><li>Enhanced GTM Efficiency</li><li>SEA Regional Growth</li></ul>
    <h2>IUX</h2>
    <p>Leveraged Clickeon's exclusive partner network and proprietary 1st-party data to drive an aggressive expansion into SEA. We identified and captured high-value client segments that traditional methods missed, resulting in accelerated growth and superior lead quality.</p>
    <ul><li>Data-Driven Expansion</li><li>Premium Client Acquisition</li><li>Accelerated Market Entry</li></ul>
    <h2>VCG Markets</h2>
    <p>Developed and deployed a robust GTM framework for the LATAM market. Beyond initial entry, we engineered a full-scale automated growth engine and performance funnel, turning the region into a consistent revenue driver for the brand.</p>
    <ul><li>LATAM Profitability</li><li>End-to-End Growth Funnel</li><li>Automated Revenue Engine</li></ul>
    <nav>
      <a href="/contact">Book A GTM Strategy Call</a>
      <a href="/services">View Our Services</a>
    </nav>
  `,
  "/contact": `
    <h1>Contact Clickeon — Book a Fintech Marketing Strategy Call</h1>
    <p>Ready to scale your fintech brand? Get in touch with our team for a GTM strategy consultation. We help Forex and Crypto brands scale with institutional-grade marketing precision.</p>
    <h2>Get In Touch</h2>
    <p>Email: sales@clickeon.com</p>
    <p>Location: The One Tower, Sheikh Zayed Rd, Barsha Heights, Dubai</p>
    <h2>Our Services</h2>
    <ul>
      <li><a href="/services#fintech-seo">Fintech SEO</a></li>
      <li><a href="/services#media-buying">Media Buying</a></li>
      <li><a href="/services#martech">Martech</a></li>
      <li><a href="/services#pr-management">PR Management</a></li>
    </ul>
    <nav>
      <a href="/services">View Services</a>
      <a href="/case-studies">View Case Studies</a>
      <a href="/about">About Us</a>
    </nav>
  `,
  "/join-team": `
    <h1>Careers at Clickeon — Join Our Fintech Marketing Team</h1>
    <p>Join Clickeon's team of fintech marketing specialists in Dubai. We are a fast-growing fintech marketing agency looking for talented individuals who are passionate about data-driven marketing in the Forex and Crypto space.</p>
    <h2>Why Clickeon?</h2>
    <p>We offer the opportunity to work with global fintech brands, cutting-edge martech tools, and a team obsessed with performance and results. Based in Dubai at The One Tower, Sheikh Zayed Rd, Barsha Heights.</p>
    <nav>
      <a href="/contact">Contact Us</a>
      <a href="/about">About Clickeon</a>
    </nav>
  `,
  "/privacy": `
    <h1>Privacy Policy — Clickeon</h1>
    <p>This privacy policy explains how Clickeon collects, uses, and protects your personal data when you visit our website or use our services.</p>
    <nav><a href="/">Home</a><a href="/contact">Contact Us</a></nav>
  `,
  "/terms": `
    <h1>Terms of Service — Clickeon</h1>
    <p>These terms of service govern your use of the Clickeon website and services. By using our site, you agree to these terms.</p>
    <nav><a href="/">Home</a><a href="/contact">Contact Us</a></nav>
  `,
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

function getContentForPath(urlPath: string): string {
  const cleanPath = urlPath.split("?")[0].split("#")[0];

  if (routeContent[cleanPath]) {
    return routeContent[cleanPath];
  }

  if (cleanPath.startsWith("/guides/")) {
    return `
      <h1>Free Fintech Marketing Guide — Clickeon</h1>
      <p>Download Clickeon's expert guide on scaling Forex and Crypto brands. Learn proven strategies for SEO, media buying, martech, and PR in the fintech industry.</p>
      <nav><a href="/contact">Contact Us</a><a href="/services">Our Services</a></nav>
    `;
  }

  return routeContent["/"];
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

  const preRenderedContent = getContentForPath(urlPath);
  const seoBlock = `<div id="seo-content" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap">${preRenderedContent}</div>`;

  result = result.replace("</head>", `${jsonLd}\n  </head>`);
  result = result.replace(
    '<div id="root"></div>',
    `${seoBlock}\n    <div id="root"></div>`
  );

  return result;
}
