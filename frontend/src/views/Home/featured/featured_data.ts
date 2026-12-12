export interface Featured {
  id: number;
  image_url: string;
  cta_text: string;
  to: string;
}

export const featuredCardData: Featured[] = [
  {
    id: 1,
    image_url: "anna-hecker-jewelry.avif",
    cta_text:
      " Every necklace tells your story — unique, bold, and beautiful,just like you.",
    to: "/products/category/jewelry",
  },
  {
    id: 2,
    image_url: "featured_watch.jpg",
    cta_text:
      " Our latest watch drop is turning heads — are you ready to standout?",
    to: "/products/category/watches",
  },
  {
    id: 3,
    cta_text: "Our hats don’t just block the sun, they turn heads.",
    image_url: "featured_headwear.jpg",
    to: "/products/category/headwear",
  },
  {
    id: 4,
    cta_text: "Stay connected, stay on time — redefine smart with every tick.",
    image_url: "featured_watch1.jpg",
    to: "/products/category/watches",
  },
];
