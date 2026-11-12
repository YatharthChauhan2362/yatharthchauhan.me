/*
  Photos for /gallery and the inner pages. Files in public/img/gallery, resized to 1800px and
  stripped of all metadata (no EXIF or GPS) by sharp. Captions are placeholders taken only
  from what is visible in each photo (event signs, badges); Yatharth will send the real
  stories, which go in `story`. Kept out on purpose: photos with children, and close-ups of
  other people who never agreed to be on the site.
*/
export type GalleryCat = "stage" | "events" | "desk" | "swag" | "places" | "portraits";
export type Photo = { slug: string; cat: GalleryCat; alt: string; where: string; // "" when the photo does not show it
  w: number; h: number; story?: string };

export const GALLERY_CATS: { id: GalleryCat; label: string }[] = [
  { id: "stage", label: "On stage" },
  { id: "events", label: "Events" },
  { id: "desk", label: "At my desk" },
  { id: "swag", label: "Swag" },
  { id: "places", label: "Places" },
  { id: "portraits", label: "Portraits" },
];

export const photos: Photo[] = [
  { slug: "cd-pune-stage", cat: "stage", alt: "AI Agents for Self-Healing DevSecOps Pipelines", where: "AWS Community Day Pune", w: 1800, h: 1080 },
  { slug: "cd-pune-robot", cat: "stage", alt: "Speaking at AWS Community Day", where: "AWS Community Day Pune", w: 1800, h: 1200 },
  { slug: "cd-pune-audience", cat: "stage", alt: "The room at AWS Community Day", where: "AWS Community Day Pune", w: 1800, h: 1200 },
  { slug: "cd-pune-agenda", cat: "stage", alt: "Track 2 agenda, my session listed", where: "AWS Community Day Pune", w: 1800, h: 1252 },
  { slug: "on-stage-thanks", cat: "stage", alt: "Thank you on stage", where: "AWS Community Day", w: 1800, h: 1200 },
  { slug: "sql-meetup", cat: "stage", alt: "Speaking at a Distributed SQL meetup", where: "", w: 1280, h: 1519 },
  { slug: "student-session", cat: "stage", alt: "A session for students", where: "", w: 1800, h: 1484 },
  { slug: "student-qa", cat: "stage", alt: "Questions from the floor", where: "", w: 1350, h: 1800 },
  { slug: "classroom", cat: "stage", alt: "Teaching a classroom batch", where: "", w: 1800, h: 1350 },
  { slug: "agentic-workshop", cat: "stage", alt: "Agentic AI workshop", where: "", w: 1800, h: 1621 },
  { slug: "ai-conclave-keynote", cat: "events", alt: "Keynote day at AWS AI Conclave", where: "AWS AI Conclave, Bengaluru", w: 994, h: 1536 },
  { slug: "ai-conclave", cat: "events", alt: "AWS AI Conclave", where: "Bengaluru", w: 1264, h: 1536 },
  { slug: "ai-conclave-stage", cat: "events", alt: "The AWS AI Conclave main stage", where: "Bengaluru", w: 1280, h: 1442 },
  { slug: "genai-aws", cat: "events", alt: "Generative AI at AWS", where: "AWS AI Conclave", w: 1489, h: 1536 },
  { slug: "ai-conclave-badge", cat: "events", alt: "My AWS AI Conclave badge", where: "Bengaluru", w: 1280, h: 1499 },
  { slug: "aws-summit", cat: "events", alt: "AWS Summit Bengaluru", where: "Bengaluru", w: 1350, h: 1800 },
  { slug: "aws-summit-booth", cat: "events", alt: "AWS Summit Bengaluru", where: "Bengaluru", w: 1397, h: 1800 },
  { slug: "namma-summit", cat: "events", alt: "Namma Summit", where: "", w: 1371, h: 1800 },
  { slug: "aws-startups", cat: "events", alt: "AWS Startups", where: "", w: 1364, h: 1800 },
  { slug: "constellation", cat: "events", alt: "GitHub Constellation '26", where: "", w: 1800, h: 1508 },
  { slug: "constellation-hi", cat: "events", alt: "GitHub Constellation '26", where: "", w: 1350, h: 1800 },
  { slug: "constellation-blocks", cat: "events", alt: "GitHub Constellation '26", where: "", w: 1445, h: 1800 },
  { slug: "constellation-hall", cat: "events", alt: "The Constellation keynote hall", where: "GitHub Constellation '26", w: 1800, h: 1350 },
  { slug: "constellation-badge", cat: "events", alt: "My Constellation badge", where: "GitHub Constellation '26", w: 1012, h: 1800 },
  { slug: "constellation-gate", cat: "events", alt: "GitHub Constellation '26", where: "", w: 1350, h: 1800 },
  { slug: "constellation-mona", cat: "events", alt: "GitHub Constellation '26", where: "", w: 1350, h: 1800 },
  { slug: "community-day-awsome", cat: "events", alt: "AWS Community Day", where: "AWS User Groups", w: 1144, h: 1536 },
  { slug: "aerospike", cat: "events", alt: "Aerospike Summit Tour", where: "Bengaluru", w: 1151, h: 1536 },
  { slug: "innovation-hub", cat: "events", alt: "Microsoft Innovation Hub", where: "", w: 1800, h: 1645 },
  { slug: "luxor-tower", cat: "events", alt: "Microsoft Luxor Tower", where: "Bengaluru", w: 604, h: 788 },
  { slug: "community-builders", cat: "desk", alt: "AWS Community Builders", where: "At my desk", w: 1600, h: 1067 },
  { slug: "azure-certs", cat: "desk", alt: "Azure certifications on the wall screen", where: "At my desk", w: 1800, h: 1200 },
  { slug: "how-i-passed", cat: "desk", alt: "How I passed AWS Generative AI Developer", where: "Recording for YouTube", w: 1241, h: 1536 },
  { slug: "yt-500k", cat: "desk", alt: "Yatri Cloud at 5,00,000 views", where: "My YouTube setup", w: 1800, h: 1351 },
  { slug: "linkedin-kit", cat: "swag", alt: "LinkedIn kit", where: "Swag", w: 1800, h: 1064 },
  { slug: "microsoft-kit", cat: "swag", alt: "Microsoft kit", where: "Swag", w: 1800, h: 1230 },
  { slug: "azure-kit", cat: "swag", alt: "Azure Developer Community kit", where: "Swag", w: 1800, h: 1350 },
  { slug: "aws-kit", cat: "swag", alt: "AWS Community kit", where: "Swag", w: 1800, h: 1286 },
  { slug: "mlsa-gold", cat: "swag", alt: "Gold Microsoft Learn Student Ambassador", where: "Swag", w: 1435, h: 1131 },
  { slug: "microsoft-thanks", cat: "swag", alt: "A thank-you note from Microsoft", where: "Swag", w: 1152, h: 1536 },
  { slug: "microsoft-sleeve", cat: "swag", alt: "Microsoft laptop sleeve", where: "Swag", w: 911, h: 1536 },
  { slug: "microsoft-keycap", cat: "swag", alt: "Microsoft keycap", where: "Swag", w: 1012, h: 1800 },
  { slug: "amazon", cat: "places", alt: "Amazon", where: "", w: 1496, h: 1536 },
  { slug: "flipkart", cat: "places", alt: "Flipkart", where: "", w: 1255, h: 1536 },
  { slug: "flipkart-mug", cat: "places", alt: "Coffee at Flipkart", where: "", w: 1152, h: 1536 },
  { slug: "ola", cat: "places", alt: "Ola", where: "", w: 1152, h: 1536 },
  { slug: "ub-tower", cat: "places", alt: "City skyline at dusk", where: "", w: 721, h: 1044 },
  { slug: "tech-park", cat: "places", alt: "A tech park", where: "", w: 1152, h: 1536 },
  { slug: "portrait-blazer", cat: "portraits", alt: "Portrait", where: "", w: 1334, h: 1334 },
  { slug: "portrait-green", cat: "portraits", alt: "Portrait", where: "", w: 1501, h: 1501 },
  { slug: "portrait-smile", cat: "portraits", alt: "Portrait", where: "", w: 1573, h: 1800 },
  { slug: "portrait-hall", cat: "portraits", alt: "Portrait", where: "", w: 1349, h: 1800 },
  { slug: "portrait-chandelier", cat: "portraits", alt: "Portrait", where: "", w: 1139, h: 1800 },
  { slug: "portrait-balcony", cat: "portraits", alt: "Portrait", where: "", w: 1349, h: 1800 },
  { slug: "portrait-window", cat: "portraits", alt: "Portrait", where: "", w: 1350, h: 1800 },
  { slug: "portrait-flowers", cat: "portraits", alt: "Portrait", where: "", w: 1561, h: 1800 },
  { slug: "portrait-wood", cat: "portraits", alt: "Portrait", where: "", w: 1350, h: 1800 },
  { slug: "portrait-lean", cat: "portraits", alt: "Portrait", where: "", w: 1349, h: 1800 },
  { slug: "portrait-garden", cat: "portraits", alt: "Portrait", where: "", w: 1349, h: 1800 },
  { slug: "portrait-chair", cat: "portraits", alt: "Portrait", where: "", w: 1350, h: 1800 },
  { slug: "portrait-trees", cat: "portraits", alt: "Portrait", where: "", w: 1350, h: 1800 },
  { slug: "portrait-leaves", cat: "portraits", alt: "Portrait", where: "", w: 1356, h: 1800 },
  { slug: "portrait-yellow", cat: "portraits", alt: "Portrait", where: "", w: 1152, h: 1536 },
  { slug: "portrait-mural", cat: "portraits", alt: "Portrait", where: "", w: 1280, h: 1532 },
  { slug: "portrait-jacket", cat: "portraits", alt: "Portrait", where: "", w: 1350, h: 1800 },
];

/* "All" on /gallery shows these first, in this order, then a "Show all" button reveals the rest */
export const FEATURED = [
  "cd-pune-stage", "ai-conclave-keynote", "constellation-hi", "yt-500k", "sql-meetup", "aws-summit",
  "student-session", "cd-pune-audience", "constellation", "how-i-passed", "agentic-workshop", "namma-summit",
  "azure-kit", "ai-conclave", "portrait-blazer", "student-qa", "aws-startups", "mlsa-gold",
  "constellation-blocks", "cd-pune-agenda", "innovation-hub", "portrait-green", "community-builders", "aerospike",
];
/* every photo, featured first */
export const ordered: Photo[] = [
  ...FEATURED.map((s) => photos.find((p) => p.slug === s)!).filter(Boolean),
  ...photos.filter((p) => !FEATURED.includes(p.slug)),
];

export const photo = (slug: string) => {
  const p = photos.find((x) => x.slug === slug);
  if (!p) throw new Error(`gallery photo missing: ${slug}`);
  return p;
};
export const src = (p: Photo | string) => `/img/gallery/${typeof p === "string" ? p : p.slug}.jpg`;
