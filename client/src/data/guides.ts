export interface GuideConfig {
  title: string;
  description: string;
  bullets: string[];
  pdfFile: string;
  previewImage: string;
}

export const guides: Record<string, GuideConfig> = {
  "fintech-playbook": {
    title: "The Fintech Performance Marketing Playbook",
    description: "A complete framework for scaling fintech brands through paid media, SEO, and marketing automation. Built from real campaign data across 50+ Forex & Crypto clients.",
    bullets: [
      "How to structure campaigns for regulated financial products",
      "The 3 channels that drive 80% of fintech growth",
      "Real benchmarks from $20M+ in managed ad spend",
      "AI-powered optimization strategies that reduce CAC by 30%+"
    ],
    pdfFile: "/guides/fintech-playbook.pdf",
    previewImage: "/images/guide-fintech-playbook.png"
  }
};
