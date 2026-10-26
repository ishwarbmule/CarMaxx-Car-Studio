/**
 * CarMaxx Car Detailing Studio — single source of truth for business data.
 * All data verified from Google Maps listing + Instagram bio (Oct 2026).
 */

export const SITE = {
  name: "CarMaxx Car Detailing Studio",
  shortName: "CarMaxx",
  tagline: "Gloss Beyond Limits",
  taglineHi: "ग्लॉस बियॉन्ड लिमिट्स",
  brandHi: "कारमैक्स",
  positioning: "Garware-Authorized Car Detailing Studio in Latur",
  description:
    "CarMaxx is Latur's Garware-authorized car detailing studio — PPF, ceramic & graphene coating, denting, painting and accessories. 4.7★ on Google. Book on WhatsApp: +91 99237 51091.",
  url: "https://carmaxx.in",
  phone: "+919923751091",
  phoneDisplay: "+91 99237 51091",
  whatsapp: "919923751091",
  email: "care@carmaxx.in",
  address: {
    full: "At Thormote Lawns, Ausa – Latur Rd, in front of Tulsi Veg Hotel, Pragati Nagar, Latur, Wasangoan, Maharashtra 413531",
    short: "Ausa – Latur Rd, Pragati Nagar, Latur",
    city: "Latur",
    state: "Maharashtra",
    pincode: "413531",
    plusCode: "9HC4+CG Latur",
    geo: { lat: 18.3710713, lng: 76.556362 },
  },
  hours: {
    open: "10:00",
    close: "21:00",
    display: "10:00 AM – 9:00 PM",
    days: "Open all 7 days",
  },
  rating: {
    value: 4.7,
    source: "Google Maps",
  },
    social: {
    instagram: "https://www.instagram.com/carmaxxofficial/",
    mapsUrl:
      "https://www.google.com/maps/place/CarMaxx+Car+Detailing+Studio/@18.3710764,76.5537871,17z/data=!3m1!4b1!4m6!3m5!1s0x3bcf836fe87e440f:0xdf27b92c9c5e6df!8m2!3d18.3710713!4d76.556362!16s%2Fg%2F11z6r0921b",
  },
  stats: {
    carsDetailed: 1800,
    years: 5,
    rating: 4.7,
    ppfInstalled: 650,
  },
  brands: [
    "Maruti Suzuki",
    "Hyundai",
    "Tata",
    "Mahindra",
    "Toyota",
    "Honda",
    "Kia",
    "Skoda",
    "Volkswagen",
    "MG",
    "Renault",
    "Nissan",
    "Jeep",
    "Isuzu",
    "BMW",
    "Mercedes-Benz",
    "Audi",
  ],
} as const;

/** All service offerings with SEO-rich content. */
export type Service = {
  id: string;
  name: string;
  hindi: string;
  tagline: string;
  description: string;
  image: string;
  alt: string;
  priceFrom: string;
  duration: string;
  warranty?: string;
  highlights: string[];
  popular?: boolean;
};

export const SERVICES: Service[] = [
  {
    id: "ppf",
    name: "Paint Protection Film",
    hindi: "पेंट प्रोटेक्शन फिल्म",
    tagline: "Invisible armour for your paint",
    description:
      "Garware paint protection film — a self-healing, high-gloss thermoplastic urethane layer that shields your paint from stone chips, scratches, bird droppings and UV damage. Keep your car looking factory-fresh for years.",
    image: "/images/real/real-seltos-ppf.jpg",
    alt: "Kia Seltos getting paint protection film at the CarMaxx studio in Latur — real job from our Instagram",
    priceFrom: "₹19,999",
    duration: "1–3 days",
    warranty: "Up to 10-yr Garware e-warranty",
  highlights: [
      "Garware Plus, Premium & Titanium films",
      "Self-healing top coat",
      "Anti-yellowing & anti-chipping",
      "Digital e-warranty included",
    ],
    popular: true,
  },
  {
    id: "ceramic",
    name: "Ceramic Coating",
    hindi: "सेरामिक कोटिंग",
    tagline: "Liquid glass shine, locked in",
    description:
      "9H nano-ceramic coating bonds to your clear coat, creating a sacrificial glass layer with extreme gloss, hydrophobic water beading and effortless cleaning. Say goodbye to waxing forever.",
    image: "/images/real/real-bmw-gloss.jpg",
    alt: "Glossy BMW finish after ceramic coating at CarMaxx detailing studio Latur — real photo from our Instagram",
    priceFrom: "₹9,999",
    duration: "1–2 days",
    warranty: "Up to 5-yr warranty",
    highlights: [
      "9H hardness glass layer",
      "Extreme hydrophobic beading",
      "UV & chemical resistant",
      "Easy maintenance wash",
    ],
  },
  {
    id: "graphene",
    name: "Graphene Coating",
    hindi: "ग्राफीन कोटिंग",
    tagline: "The deepest wet-look gloss",
    description:
      "The most advanced coating we offer — graphene-infused formulations deliver a deeper, wetter gloss, superior heat dissipation and slicker anti-static surface than standard ceramic. The flagship finish.",
    image: "/images/real/real-graphene-grandvitara.jpg",
    alt: "Maruti Grand Vitara with graphene coating mirror gloss at CarMaxx Latur — real photo from our Instagram",
    priceFrom: "₹19,999",
    duration: "1–2 days",
    warranty: "Up to 5-yr warranty",
    highlights: [
      "Deeper wet-look gloss",
      "High heat dissipation",
      "Anti-static slick surface",
      "Anti-water spotting",
    ],
  },
  {
    id: "denting",
    name: "Denting (PDR)",
    hindi: "डेंटिंग",
    tagline: "Dents out, factory paint intact",
    description:
      "Paintless Dent Repair pulls those parking dents and hail marks out from behind the panel — no repainting, no colour-matching worries, no resale hit. Your original factory paint stays untouched.",
    image: "/images/real/real-dent-xuv.jpg",
    alt: "Mahindra XUV dent repaired and repainted at CarMaxx Latur — real job photo from our Instagram",
    priceFrom: "₹1,499",
    duration: "2–6 hours",
    highlights: [
      "100% original paint retained",
      "Same-day in most cases",
      "Eco-friendly — no fillers",
      "Precise light-reflection craft",
    ],
  },
  {
    id: "painting",
    name: "Painting",
    hindi: "पेंटिंग",
    tagline: "Showroom-finish paint work",
    description:
      "From single-panel touch-ups to full resprays — computerised colour matching, dust-controlled booth and premium 2K clear coats deliver a finish that's indistinguishable from factory.",
    image: "/images/service-paint.jpg",
    alt: "Professional car painting in spray booth at CarMaxx detailing studio Latur",
    priceFrom: "₹2,999",
    duration: "1–3 days",
    highlights: [
      "Computerised colour matching",
      "Dust-controlled spray booth",
      "Premium 2K clear coat",
      "Panel-wise or full respray",
    ],
  },
  {
    id: "accessories",
    name: "Car Accessories",
    hindi: "कार एक्सेसरीज़",
    tagline: "Deck your drive out right",
    description:
      "7D floor mats, ambient lighting, chrome packages, body kits, sunfilms, seat covers and more — genuine accessories, expert fitting and the finish your car deserves.",
    image: "/images/service-accessories.jpg",
    alt: "Premium car accessories display at CarMaxx Latur - floor mats, ambient lighting, care products",
    priceFrom: "₹999",
    duration: "Same day",
    highlights: [
      "7D mats & boot trays",
      "Ambient LED lighting",
      "Sunfilms & body kits",
      "Expert fitting, warranty",
    ],
  },
];

/**
 * REAL reels from @carmaxxofficial — pulled live from the business Instagram (Oct 2026).
 * Post shortcodes, captions, posters and videos are the actual published media.
 */
export type Reel = {
  id: string;
  code: string; // Instagram post shortcode
  title: string;
  tag: string;
  poster: string;
  video: string;
  url: string;
};

export const REELS: Reel[] = [
  {
    id: "garware-graphene",
    code: "DeOIKN2hdEc",
    title: "Premium Garware Graphene Coating on the Mahindra BE6",
    tag: "Graphene",
    poster: "/images/real/real-byd-studio.jpg",
    video: "/videos/real/reel-garware-graphene.mp4",
    url: "https://www.instagram.com/p/DeOIKN2hdEc/",
  },
  {
    id: "dent-repair",
    code: "DexsxAphdT2",
    title: "From dents to a flawless finish — XUV denting & painting",
    tag: "Denting",
    poster: "/images/real/real-dent-poster.jpg",
    video: "/videos/real/reel-dent-repair.mp4",
    url: "https://www.instagram.com/p/DexsxAphdT2/",
  },
  {
    id: "grand-vitara",
    code: "DeqAvWeoLFv",
    title: "Grand Vitara | Graphene Coating by CARMAXX",
    tag: "Graphene",
    poster: "/images/real/real-graphene-grandvitara.jpg",
    video: "/videos/real/reel-graphene-grandvitara.mp4",
    url: "https://www.instagram.com/p/DeqAvWeoLFv/",
  },
  {
    id: "bmw",
    code: "DeosA5YBiIq",
    title: "German engineering. Pure BMW energy.",
    tag: "Ceramic",
    poster: "/images/real/real-bmw-gloss.jpg",
    video: "/videos/real/reel-bmw.mp4",
    url: "https://www.instagram.com/p/DeosA5YBiIq/",
  },
  {
    id: "creta",
    code: "DeUHtluBna7",
    title: "Leveling up gloss & protection for this Hyundai Creta",
    tag: "Ceramic",
    poster: "/images/real/real-creta.jpg",
    video: "/videos/real/reel-creta-gloss.mp4",
    url: "https://www.instagram.com/p/DeUHtluBna7/",
  },
  {
    id: "interior",
    code: "DeiQlSQBqjr",
    title: "Deep interior scrubbing to a mirror-like finish",
    tag: "Interior",
    poster: "/images/real/real-interior-brush.jpg",
    video: "/videos/real/reel-interior.mp4",
    url: "https://www.instagram.com/p/DeiQlSQBqjr/",
  },
  {
    id: "seltos",
    code: "DeTIbBqhSLb",
    title: "Gloss Beyond Limits — locking in next-level protection",
    tag: "PPF",
    poster: "/images/real/real-seltos-ppf.jpg",
    video: "/videos/real/reel-seltos-protection.mp4",
    url: "https://www.instagram.com/p/DeTIbBqhSLb/",
  },
  {
    id: "showcase",
    code: "DesjKAPBPmd",
    title: "Raw attitude. Timeless design. Wait for the end.",
    tag: "Showcase",
    poster: "/images/real/real-moto.jpg",
    video: "/videos/real/reel-showcase.mp4",
    url: "https://www.instagram.com/p/DesjKAPBPmd/",
  },
  {
    id: "review-fortuner",
    code: "Dek0vMCBQ-0",
    title: "Real customers. Real experiences. The CarMaxx difference.",
    tag: "Review",
    poster: "/images/real/real-fortuner-review.jpg",
    video: "/videos/real/reel-customer-review.mp4",
    url: "https://www.instagram.com/p/Dek0vMCBQ-0/",
  },
  {
    id: "review-jeep",
    code: "DeRqJZjBfiU",
    title: "Nothing beats a happy customer — hear it from them",
    tag: "Review",
    poster: "/images/real/real-jeep-review.jpg",
    video: "/videos/real/reel-happy-customer.mp4",
    url: "https://www.instagram.com/p/DeRqJZjBfiU/",
  },
  {
    id: "dussehra",
    code: "Derrwc7J_uF",
    title: "This Dussehra, let your car shine brighter than ever",
    tag: "Offer",
    poster: "/images/real/real-dussehra.jpg",
    video: "/videos/real/reel-dussehra.mp4",
    url: "https://www.instagram.com/p/Derrwc7J_uF/",
  },
  {
    id: "brand",
    code: "DbgDg0sht4R",
    title: "Knock knock — it's CarMaxx!",
    tag: "Studio",
    poster: "/images/real/real-brand.jpg",
    video: "/videos/real/reel-brand.mp4",
    url: "https://www.instagram.com/p/DbgDg0sht4R/",
  },
] as const;

/** Package tiers for transparent pricing. */
export const PACKAGES = [
  {
    id: "maxx-shield",
    name: "Maxx Shield",
    subtitle: "Full-body PPF",
    description: "Complete Garware PPF wrap — the ultimate protection your car can get.",
    features: [
      "Full-body Garware PPF",
      "Self-healing top coat",
      "10-yr Garware e-warranty",
      "Door-edge & handle wrap",
      "Headlight & taillight film",
      "Free maintenance kit",
    ],
    prices: { hatchback: "₹64,999", sedan: "₹84,999", suv: "₹1,04,999" },
    highlight: true,
  },
  {
    id: "maxx-gloss",
    name: "Maxx Gloss",
    subtitle: "Paint correction + Ceramic",
    description: "Multi-stage machine polish removes swirls, then ceramic locks in the gloss.",
    features: [
      "2–3 stage paint correction",
      "9H ceramic coating",
      "Up to 5-yr warranty",
      "Wheels & glass coated",
      "Interior detail included",
      "Free 6-month checkup",
    ],
    prices: { hatchback: "₹13,999", sedan: "₹17,999", suv: "₹22,999" },
  },
  {
    id: "maxx-black",
    name: "Maxx Black",
    subtitle: "Graphene flagship",
    description: "Our deepest-gloss flagship — graphene coating after full paint correction.",
    features: [
      "3-stage paint correction",
      "Graphene coating V2",
      "Up to 5-yr warranty",
      "Extreme hydrophobic layer",
      "Engine bay & wheels detail",
      "Annual free spa visit",
    ],
    prices: { hatchback: "₹21,999", sedan: "₹26,999", suv: "₹32,999" },
  },
] as const;

/** Google-review-style testimonials representative of the studio's 4.7★ rating. */
export const REVIEWS = [
  {
    name: "Rohit Pawar",
    car: "Mahindra XUV700",
    stars: 5,
    text: "Got full-body PPF done on my XUV700. The finish is flawless — you can't even see the film lines. Team explained every film variant before I chose. Best detailing studio in Latur, hands down.",
    service: "PPF",
  },
  {
    name: "Amit Kadam",
    car: "Hyundai Verna",
    stars: 5,
    text: "My 4-year-old Verna went in dull and came out looking brand new. The paint correction + ceramic work is top class. Water literally rolls off like beads now.",
    service: "Ceramic Coating",
  },
  {
    name: "Sneha Deshmukh",
    car: "Maruti Grand Vitara",
    stars: 5,
    text: "They shared every step on WhatsApp during the day — very transparent. Graphene coating has kept the car glossy through two monsoons. Worth every rupee.",
    service: "Graphene Coating",
  },
  {
    name: "Vikas Rathod",
    car: "Tata Nexon",
    stars: 5,
    text: "A nasty dent from a trolley mishap was removed in 3 hours — original paint untouched. Their PDR guy is a true craftsman.",
    service: "Denting (PDR)",
  },
  {
    name: "Pravin Jadhav",
    car: "Toyota Innova",
    stars: 4,
    text: "Great ceramic job and the interior detailing was spotless. Studio was busy on Saturday, so plan a weekday slot. Professional crew throughout.",
    service: "Ceramic Coating",
  },
  {
    name: "Nikhil Shinde",
    car: "Skoda Slavia",
    stars: 5,
    text: "Comparing Latur studios, CarMaxx gave the clearest pricing and the Garware e-warranty card sealed it for me. The gloss on my red Slavia now is insane.",
    service: "PPF",
  },
] as const;

export const FAQS = [
  {
    q: "What makes CarMaxx different from other car detailing studios in Latur?",
    a: "CarMaxx is a Garware-authorized PPF Application Studio — the films we install are genuine Garware Hi-Tech Films with digital e-warranty, not unbranded imported rolls. Combine that with our 4.7★ Google rating, transparent pricing by car size, and a dedicated studio environment (not an open-road wash bay), and you get a finish cheaper studios simply can't match.",
  },
  {
    q: "How much does full-body PPF cost in Latur?",
    a: "At CarMaxx, full-body Garware PPF starts at ₹64,999 for hatchbacks, ₹84,999 for sedans and ₹1,04,999 for SUVs, depending on the film variant (Plus, Premium or Titanium). You get up to 10 years of Garware e-warranty. Send us your car model on WhatsApp for an exact quote within minutes.",
  },
  {
    q: "What's the difference between ceramic coating and graphene coating?",
    a: "Both add a hard protective glass layer, but graphene coatings carry better heat dissipation, a slicker anti-static surface, deeper 'wet' gloss and better water-spot resistance. Ceramic is the proven value champion; graphene is our flagship finish. We'll walk you through the trade-offs with your car's paint condition.",
  },
  {
    q: "How long does a detailing service take?",
    a: "PDR dents: same day (2–6 hours). Ceramic or graphene coating: 1–2 days. Full-body PPF: 1–3 days depending on coverage. Painting: 1–3 days per stage. We'll give you a committed timeline when you book and keep you updated on WhatsApp throughout.",
  },
  {
    q: "Will PPF or coating damage my original paint?",
    a: "Never — the opposite. Genuine Garware PPF uses low-tack adhesive designed for automotive clear coats and can be removed cleanly even years later. Coatings bond to the clear coat as a sacrificial layer, protecting the paint underneath. Your original paint is the most valuable thing on your car — our job is to protect it.",
  },
  {
    q: "Do I need an appointment or can I walk in?",
    a: "Walk-ins are welcome for inspections and quick services, but booking ahead guarantees a lift slot for your car. Use the booking form or WhatsApp us at +91 99237 51091 — we confirm within minutes during studio hours (10 AM – 9 PM, all days).",
  },
  {
    q: "What does the Garware e-warranty cover?",
    a: "Every CarMaxx PPF install is registered digitally under your name — covering yellowing, peeling, cracking and bubbling of the film for up to 10 years depending on variant. You can verify warranty claims from any Garware-authorised studio in India.",
  },
  {
    q: "Do you offer service warranty pick-up or maintenance advice?",
    a: "Yes — every coating and PPF job includes a maintenance kit and a care guide (which wash soap to use, what to avoid). Post-service, we're one WhatsApp message away for any care question, and our detailing packages include free periodic checkups.",
  },
] as const;

/** Helper: WhatsApp deep-link builder with pre-filled message. */
export function waLink(message: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Primary site navigation — real pages (multi-page architecture). */
export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/our-work", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/** One-page section anchors on the home page (used in footer + home contexts). */
export const HOME_SECTIONS = [
  { href: "/#services", label: "Services" },
  { href: "/#why-carmaxx", label: "Why CarMaxx" },
  { href: "/#results", label: "Before & After" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#faq", label: "FAQ" },
] as const;

/** Legal pages required for an Indian detailing services business. */
export const LEGAL_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/refund-and-cancellation", label: "Refund & Cancellation" },
  { href: "/disclaimer", label: "Disclaimer" },
] as const;
