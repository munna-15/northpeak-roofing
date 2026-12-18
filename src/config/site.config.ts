export type SectionId = "hero" | "stats" | "story" | "solutions" | "check" | "included" | "gallery" | "materials" | "process" | "faq" | "contact" | "cta";
type Img = { src: string; alt: string; width: number; height: number };
const img = (src: string, alt: string, width = 1200, height = 800): Img => ({ src: `/images/${src}`, alt, width, height });

/* DEMO CONTENT: the company, phone, email and claims are placeholders. Replace before launch. */
export const site = {
  url: "https://example.com",
  name: "Northpeak Roofing",
  description: "Residential and commercial roof repair, replacement and inspection in Kansas City.",
  phone: "(816) 555-0142",
  email: "hello@example.com",
  city: "Kansas City", region: "MO",
  areas: ["Kansas City", "Lee’s Summit", "Overland Park", "Independence"],
  hours: "Mon–Sat, 7am–6pm",
  social: [
    { icon: "instagram", label: "Instagram", href: "https://instagram.com" },
    { icon: "facebook", label: "Facebook", href: "https://facebook.com" },
    { icon: "tiktok", label: "TikTok", href: "https://tiktok.com" },
  ] as { icon: "instagram" | "facebook" | "tiktok"; label: string; href: string }[],
  theme: {
    fonts: { display: "madeforDisplay", body: "madeforText" } as const,
    colors: { bg: "#FFFFFF", surface: "#F6F3EF", text: "#1B2A3A", muted: "#5F6B76", primary: "#1B2A3A", accent: "#D9622B", book: "#D9622B", border: "#E4DDD5", overlay: "#0E1620" },
  },
  order: ["hero", "stats", "story", "solutions", "check", "included", "gallery", "materials", "process", "faq", "contact", "cta"] as SectionId[],
  nav: [
    { label: "Home", href: "#top" }, { label: "Services", href: "#services" }, { label: "Roof Check", href: "#check" }, { label: "What’s Included", href: "#included" },
    { label: "Projects", href: "#projects" }, { label: "Contact", href: "#contact" },
  ],
  cta: { book: "Free Inspection", quote: "Get a Free Estimate", href: "#contact" },
  logo: img("logo.svg", "Northpeak Roofing logo", 240, 240),
  hero: {
    eyebrow: "Repair, Replacement & Inspection",
    title: "Roofing Built to Stand Over What Matters",
    badges: ["Free Inspections", "Storm Damage Help", "Clear Written Quotes"],
    image: img("hero.jpg", "New roof on a suburban home", 1920, 1100),
  },
  stats: [
    { value: "Free", label: "Roof inspections" }, { value: "4", label: "Cities served around the metro" },
    { value: "6 days", label: "Open Monday to Saturday" }, { value: "100%", label: "Written quotes before work" },
  ],
  /* DEMO CONTENT: replace this story with the client's real history, team and photo. */
  story: {
    kicker: "Our story", title: "A Roofing Company Built on Straight Answers",
    paragraphs: [
      "Northpeak started with a simple idea: homeowners shouldn’t have to guess what is wrong with their roof or what a repair will cost.",
      "So every job begins with an inspection, photos and a written quote. You see the problem, you see the price, and you decide.",
    ],
    values: [["Honest advice", "Repair when repair is enough."], ["Clear paperwork", "Written scope before work starts."], ["Clean finish", "We leave your property tidy."]],
    image: { src: "/images/story.jpg", alt: "The Northpeak crew on a roof", width: 800, height: 1000 },
    button: "Meet us, get a quote",
  },
  why: { title: "Know What You’re Paying For", text: "Photos, a written scope and a clean site on every job.", report: [["Shingles", "Hail marks found"], ["Flashing", "Needs sealing"], ["Gutters", "Clear"]] },
  included: {
    title: "What Comes With Your New Roof", text: "In plain words, what our crew does and why it matters to you.",
    items: [
      ["Old roof removed", "We take off worn layers and haul the debris away."], ["Wood base checked", "Soft or rotten boards are shown to you before replacement."],
      ["Leak barriers installed", "Extra protection goes where water usually gets in."], ["New shingles or metal", "Installed to the manufacturer’s instructions."],
      ["Attic airflow checked", "Trapped heat and moisture can shorten a roof’s life."], ["Cleanup and walkthrough", "We sweep for nails and review the work with you."],
    ],
  },
  gallery: {
    title: "Our Work, Up Close", text: "A look at roofs, details and crews from recent jobs around Kansas City.",
    captions: ["Shingle replacement", "Standing seam metal", "Flat roof membrane", "Storm damage repair", "Flashing detail", "Gutter installation"],
  },
  check: {
    title: "Does Your Roof Need Attention?", text: "Tap every sign you have noticed.",
    signs: [
      { label: "Water stains on the ceiling", weight: 4 }, { label: "Missing or lifted shingles", weight: 3 },
      { label: "Granules in the gutters", weight: 2 }, { label: "Recent hail or strong wind", weight: 2 },
      { label: "Roof is over 20 years old", weight: 2 }, { label: "Moss or dark patches", weight: 1 },
    ],
    results: [
      { title: "Nothing selected yet", text: "Choose the signs you see to get a suggested next step." },
      { title: "Worth a check", text: "Book an inspection soon so a small issue stays small." },
      { title: "Inspect promptly", text: "These signs can point to active damage. Arrange an inspection as soon as you can." },
    ],
  },
  materials: {
    title: "Compare Roofing Materials", text: "Typical ranges. Actual life depends on product, installation and weather.",
    columns: ["Material", "Typical life", "Best for", "Upkeep"],
    rows: [
      ["Asphalt shingle", "15–30 years", "Most pitched homes", "Low"],
      ["Standing seam metal", "40–60 years", "Long-term owners", "Very low"],
      ["TPO membrane", "15–25 years", "Flat commercial roofs", "Scheduled checks"],
      ["EPDM rubber", "20–30 years", "Low-slope additions", "Scheduled checks"],
    ],
  },
  features: [
    { icon: "verified", title: "Photo Inspections", text: "See what we see. Every finding is documented with photos you can keep." },
    { icon: "check", title: "Written Estimates", text: "Scope, materials and price are set out before any work begins." },
    { icon: "pin", title: "Local Crews", text: "Roofs planned for Midwest hail, wind, heat and freeze cycles." },
    { icon: "shield", title: "Tidy Job Sites", text: "Landscaping is covered and a magnetic sweep collects stray nails." },
  ] as { icon: "verified" | "check" | "pin" | "shield"; title: string; text: string }[],
  solutions: {
    title: "Roofing for Homes and Businesses",
    text: "Choose your property type to see how we help.",
    cards: [
      { icon: "home", title: "Residential Roofing", text: "From a single missing shingle to a complete tear-off.", button: "Plan My Roof",
        points: ["Replacement: Shingle and metal systems.", "Repair: Leaks, flashing and storm damage.", "Ventilation: Protect your attic and shingles."] },
      { icon: "building", title: "Commercial Roofing", text: "Low-slope and metal roofs, scheduled around your operations.", button: "Request a Bid",
        points: ["Flat Roofs: TPO and EPDM membranes.", "Maintenance: Scheduled checks and reports.", "Coatings: Extend the life of a sound roof."] },
    ] as { icon: "home" | "building"; title: string; text: string; button: string; points: string[] }[],
  },
  process: {
    title: "From Inspection to Final Sweep",
    steps: [
      { title: "Inspect", text: "We check the roof, attic and drainage." },
      { title: "Estimate", text: "You get options and a written price." },
      { title: "Install", text: "The crew protects your property and does the work." },
      { title: "Walkthrough", text: "We review the finished roof with you." },
    ],
  },
  services: { items: ["Inspection", "Repair", "Replacement", "Storm Damage", "Commercial Roofing"].map((title) => ({ title })) },
  faq: {
    title: "Roofing Questions",
    items: [
      { q: "How do I know if I need a new roof?", a: "Curling or missing shingles, granules in gutters and repeated leaks are signs to get an inspection." },
      { q: "Can you help after a hail storm?", a: "We can inspect and document damage for you to share with your insurer. Your insurer decides coverage." },
      { q: "How long does a replacement take?", a: "It depends on size, pitch, materials and weather. Your estimate states the expected schedule." },
      { q: "Should I be home during the work?", a: "It is not usually required, but please arrange driveway access and move vehicles." },
    ],
  },
  map: { title: "Where We Work", text: "Check that your property is in our service area.", query: "Kansas City, MO", zoom: 10 },
  contact: {
    title: "Book an Inspection",
    intro: "Tell us what you are seeing: leaks, storm damage or an ageing roof.",
    info: { phone: "Call us", email: "Email us", hours: "Office hours" },
    labels: { name: "Full name", email: "Email", phone: "Phone (optional)", service: "Service", message: "Tell us about your roof" },
    submit: "Send Request", sending: "Sending…",
    success: "Thank you. Your request has been sent.",
    error: "Your request was not sent. Please call or email us instead.",
    invalid: "Enter your name, a valid email, a service and at least 10 characters about your roof.",
  },
  finalCta: {
    title: "Don’t Wait for the Next Leak",
    text: "A short inspection today can prevent an expensive repair later.",
    button: "Schedule My Inspection",
    image: img("cta.jpg", "Roofer working on a roof at sunset", 1920, 1100),
  },
  footer: { tagline: "Strong roofs. Straight answers.", linksTitle: "Explore", servicesTitle: "Services", contactTitle: "Contact" },
};
