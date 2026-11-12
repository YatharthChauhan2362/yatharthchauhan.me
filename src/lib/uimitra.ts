/*
  UImitra case work shown on /design and /developer. Copied from the UImitra site's own data
  (org/uimitra/uimitra.com/web/src/data/work.ts) on 2026-11-12, with files in public/work/<slug>.
  Only what the work itself shows: logo, palette, type pairing, screens, films. Client facts and
  numbers from that file are left out (several are marked "review" there).
*/
export type Swatch = { name: string; hex: string; role: string };
export type Shot = { src: string; alt: string };
export type Brand = {
  slug: string; name: string; sector: string; url?: string; disciplines: string[]; summary: string;
  theme: { bg: string; fg: string; accent: string; soft: string };
  palette: Swatch[];
  type: { display: string; text: string; weight: number };
  campaign: { kicker: string; headline: string; cta: string }[]; // brand lines used on the mockups
  wordmark?: [string, string]; // name as the brand sets it, second part in `brand` colour
  brand?: string;
  caseStudy: string; // full case study on uimitra.com
  logo?: { src: string; white: string; alt: string };
  lockup?: { src: string; white: string };
  shots?: Shot[];
  phones?: Shot[];
  film?: { title: string; src: string; loop: string; poster: string; length: string; youtube?: string };
};

export const brands: Brand[] = [
  {
    "slug": "saarthi",
    "name": "Saarthi",
    "sector": "Mobility / Ride app",
    "disciplines": [
      "App UI",
      "Identity",
      "Walkthrough film"
    ],
    "summary": "A ride app where the rider names the fare and picks the captain.",
    "theme": {
      "bg": "#C8F04B",
      "fg": "#0F0F0F",
      "accent": "#0F0F0F",
      "soft": "#F4F5F0"
    },
    "palette": [
      {
        "name": "Lime",
        "hex": "#C8F04B",
        "role": "Fare, route and the main button"
      },
      {
        "name": "Ink",
        "hex": "#0F0F0F",
        "role": "Mark and text"
      },
      {
        "name": "Chalk",
        "hex": "#F4F5F0",
        "role": "App background"
      },
      {
        "name": "White",
        "hex": "#FFFFFF",
        "role": "Cards and sheets"
      },
      {
        "name": "Moss",
        "hex": "#4A7A12",
        "role": "Money and confirmations"
      }
    ],
    "type": {
      "display": "Bricolage Grotesque",
      "text": "Inter Tight",
      "weight": 700
    },
    "logo": {
      "src": "/work/saarthi/mark.png",
      "white": "/work/saarthi/mark-white.png",
      "alt": "Saarthi mark"
    },
    "shots": [
      {
        "src": "/work/saarthi/fare.webp",
        "alt": "Name your own fare: a fair price per vehicle, then your offer"
      },
      {
        "src": "/work/saarthi/offers.webp",
        "alt": "Captains send offers with price, rating and arrival time"
      },
      {
        "src": "/work/saarthi/live.webp",
        "alt": "Live ride with the start PIN, trip sharing and SOS"
      },
      {
        "src": "/work/saarthi/earnings.webp",
        "alt": "Captain earnings with a weekly payout"
      }
    ],
    "phones": [
      {
        "src": "/work/saarthi/phone-01.webp",
        "alt": "Saarthi Play Store screen 01"
      },
      {
        "src": "/work/saarthi/phone-02.webp",
        "alt": "Saarthi Play Store screen 02"
      },
      {
        "src": "/work/saarthi/phone-03.webp",
        "alt": "Saarthi Play Store screen 03"
      },
      {
        "src": "/work/saarthi/phone-04.webp",
        "alt": "Saarthi Play Store screen 04"
      },
      {
        "src": "/work/saarthi/phone-05.webp",
        "alt": "Saarthi Play Store screen 05"
      },
      {
        "src": "/work/saarthi/phone-06.webp",
        "alt": "Saarthi Play Store screen 06"
      },
      {
        "src": "/work/saarthi/phone-07.webp",
        "alt": "Saarthi Play Store screen 07"
      },
      {
        "src": "/work/saarthi/phone-08.webp",
        "alt": "Saarthi Play Store screen 08"
      }
    ],
    "film": {
      "title": "App walkthrough",
      "src": "/work/saarthi/walkthrough.mp4",
      "loop": "/work/saarthi/walkthrough-loop.mp4",
      "poster": "/work/saarthi/walkthrough-poster.webp",
      "length": "1:20"
    },
    "campaign": [
      {
        "kicker": "Name your fare",
        "headline": "You set the price. Captains reply.",
        "cta": "Plan a ride"
      },
      {
        "kicker": "Safety",
        "headline": "No PIN, no ride.",
        "cta": "See how"
      },
      {
        "kicker": "Captains",
        "headline": "Paid every Monday.",
        "cta": "Drive with Saarthi"
      }
    ],
    "caseStudy": "https://uimitra.com/work/saarthi"
  },
  {
    "slug": "siddhivinayak-classes",
    "name": "SSV Classes",
    "sector": "Education / Std 11 & 12 app",
    "url": "https://www.siddhivinayakclasses.org/",
    "disciplines": [
      "Website",
      "App UI",
      "Launch film"
    ],
    "summary": "Physics, Chemistry and Maths lessons from SSV teachers, now in an app.",
    "theme": {
      "bg": "#0B5FE0",
      "fg": "#FFFFFF",
      "accent": "#FFC94A",
      "soft": "#EEF3FB"
    },
    "palette": [
      {
        "name": "SSV Blue",
        "hex": "#0B5FE0",
        "role": "Primary ground and buttons"
      },
      {
        "name": "Sun",
        "hex": "#FFC94A",
        "role": "The last word of a headline"
      },
      {
        "name": "Night",
        "hex": "#0B1F4D",
        "role": "Teacher dashboard sections"
      },
      {
        "name": "Mist",
        "hex": "#EEF3FB",
        "role": "Page ground"
      },
      {
        "name": "Ink",
        "hex": "#0B1220",
        "role": "Text"
      }
    ],
    "type": {
      "display": "Geist",
      "text": "Geist",
      "weight": 600
    },
    "shots": [
      {
        "src": "/work/ssv/home.webp",
        "alt": "SSV Classes homepage: learn it once, learn it right"
      },
      {
        "src": "/work/ssv/film.webp",
        "alt": "The launch film embedded on the site"
      },
      {
        "src": "/work/ssv/subjects.webp",
        "alt": "Physics, Chemistry and Maths, chapter by chapter"
      },
      {
        "src": "/work/ssv/dashboard.webp",
        "alt": "Dashboard for the SSV team"
      },
      {
        "src": "/work/ssv/cta.webp",
        "alt": "Closing call to action in SSV blue"
      }
    ],
    "phones": [
      {
        "src": "/work/ssv/phone.webp",
        "alt": "SSV Classes homepage on a phone"
      }
    ],
    "film": {
      "title": "App launch film",
      "src": "/work/ssv/launch-film.mp4",
      "loop": "/work/ssv/launch-loop.mp4",
      "poster": "/work/ssv/launch-poster.webp",
      "length": "1:08",
      "youtube": "https://youtu.be/Ol2yXqqePA0"
    },
    "campaign": [
      {
        "kicker": "Std 11 & 12",
        "headline": "Learn it once. Learn it right.",
        "cta": "Get a class code"
      },
      {
        "kicker": "Video lessons",
        "headline": "Your class, now an app.",
        "cta": "See the app"
      },
      {
        "kicker": "Doubts",
        "headline": "Stuck on a concept? Just ask.",
        "cta": "Ask a doubt"
      }
    ],
    "caseStudy": "https://uimitra.com/work/siddhivinayak-classes"
  },
  {
    "slug": "fetchtails",
    "name": "FetchTails",
    "sector": "Consumer app / Pet care",
    "url": "https://www.fetchtails.com/",
    "disciplines": [
      "Identity",
      "App UI",
      "Website"
    ],
    "summary": "One app for grooming, vets, walks, daycare and boarding.",
    "theme": {
      "bg": "#FFF4EA",
      "fg": "#51392A",
      "accent": "#F09358",
      "soft": "#FFE3CC"
    },
    "palette": [
      {
        "name": "Apricot",
        "hex": "#F09358",
        "role": "The mark and every button"
      },
      {
        "name": "Coat",
        "hex": "#7B5737",
        "role": "Wordmark and headlines"
      },
      {
        "name": "Bark",
        "hex": "#51392A",
        "role": "Footer and dark grounds"
      },
      {
        "name": "Cream",
        "hex": "#FFF4EA",
        "role": "Page ground"
      },
      {
        "name": "Blaze",
        "hex": "#FF7A00",
        "role": "Stats band"
      }
    ],
    "type": {
      "display": "Figtree",
      "text": "Figtree",
      "weight": 800
    },
    "logo": {
      "src": "/work/fetchtails/mark.png",
      "white": "/work/fetchtails/mark-white.png",
      "alt": "FetchTails monogram"
    },
    "lockup": {
      "src": "/work/fetchtails/logo.png",
      "white": "/work/fetchtails/logo-white.png"
    },
    "shots": [
      {
        "src": "/work/fetchtails/home.webp",
        "alt": "FetchTails homepage: your pet’s care, simplified"
      },
      {
        "src": "/work/fetchtails/why.webp",
        "alt": "Four reasons to choose FetchTails"
      },
      {
        "src": "/work/fetchtails/how.webp",
        "alt": "How it works in three steps"
      },
      {
        "src": "/work/fetchtails/screens.webp",
        "alt": "App screens: dashboard, pet profile and booking"
      }
    ],
    "phones": [
      {
        "src": "/work/fetchtails/phone.webp",
        "alt": "FetchTails homepage on a phone"
      }
    ],
    "campaign": [
      {
        "kicker": "Pet care",
        "headline": "Your pet’s care, simplified.",
        "cta": "Download the app"
      },
      {
        "kicker": "Grooming",
        "headline": "Fresh coat, zero calls.",
        "cta": "Book a groomer"
      },
      {
        "kicker": "Boarding",
        "headline": "Going away? They’re in good paws.",
        "cta": "Find boarding"
      }
    ],
    "caseStudy": "https://uimitra.com/work/fetchtails"
  },
  {
    "slug": "careerspace",
    "name": "Career Space",
    "sector": "Education / Maths & careers",
    "url": "https://careerspace.co.in/",
    "disciplines": [
      "Identity",
      "Website",
      "Workshop collateral"
    ],
    "summary": "A Bengaluru education company that takes students from confusion to curiosity.",
    "theme": {
      "bg": "#0A1226",
      "fg": "#FFFFFF",
      "accent": "#F7CB58",
      "soft": "#1C2540"
    },
    "palette": [
      {
        "name": "Night",
        "hex": "#0A1226",
        "role": "Primary ground"
      },
      {
        "name": "Sun",
        "hex": "#F7CB58",
        "role": "Actions and the italic word"
      },
      {
        "name": "Paper",
        "hex": "#F9F7F1",
        "role": "Reading sections"
      },
      {
        "name": "Dusk",
        "hex": "#141B2C",
        "role": "Cards on navy"
      },
      {
        "name": "White",
        "hex": "#FFFFFF",
        "role": "Text on navy"
      }
    ],
    "type": {
      "display": "Manrope",
      "text": "Manrope",
      "weight": 800
    },
    "logo": {
      "src": "/work/careerspace/mark.png",
      "white": "/work/careerspace/mark-white.png",
      "alt": "Career Space mark"
    },
    "lockup": {
      "src": "/work/careerspace/logo.png",
      "white": "/work/careerspace/logo-white.png"
    },
    "shots": [
      {
        "src": "/work/careerspace/home.webp",
        "alt": "Career Space homepage: from confusion to curiosity"
      },
      {
        "src": "/work/careerspace/math-cafe.webp",
        "alt": "Math Cafe, the flagship workshop"
      },
      {
        "src": "/work/careerspace/products.webp",
        "alt": "Assessment tools listed as numbered products"
      },
      {
        "src": "/work/careerspace/contact.webp",
        "alt": "Contact section in navy"
      }
    ],
    "phones": [
      {
        "src": "/work/careerspace/phone.webp",
        "alt": "Career Space homepage on a phone"
      }
    ],
    "campaign": [
      {
        "kicker": "Math Cafe",
        "headline": "Maths you can touch.",
        "cta": "Book a workshop"
      },
      {
        "kicker": "Career guidance",
        "headline": "From confusion to curiosity.",
        "cta": "Start a conversation"
      },
      {
        "kicker": "Teacher training",
        "headline": "Teach the question, not the formula.",
        "cta": "See programmes"
      }
    ],
    "caseStudy": "https://uimitra.com/work/careerspace"
  },
  {
    "slug": "webxela",
    "name": "Webxela",
    "sector": "B2B / IT & AI engineering",
    "url": "https://www.webxela.com/",
    "disciplines": [
      "Identity",
      "Website",
      "Motion"
    ],
    "summary": "An engineering firm that builds AI agents, cloud platforms and SaaS.",
    "theme": {
      "bg": "#DBFAC4",
      "fg": "#080808",
      "accent": "#080808",
      "soft": "#F2FBEA"
    },
    "palette": [
      {
        "name": "Mint",
        "hex": "#DBFAC4",
        "role": "The one colour"
      },
      {
        "name": "Ink",
        "hex": "#080808",
        "role": "Mark, text, buttons"
      },
      {
        "name": "Paper",
        "hex": "#FAF9F5",
        "role": "Reading sections"
      },
      {
        "name": "Forest",
        "hex": "#285718",
        "role": "Mint text on light"
      },
      {
        "name": "Graphite",
        "hex": "#1C1C1C",
        "role": "Dark sections"
      }
    ],
    "type": {
      "display": "Geist",
      "text": "Geist Mono",
      "weight": 500
    },
    "logo": {
      "src": "/work/webxela/mark.svg",
      "white": "/work/webxela/mark-white.svg",
      "alt": "Webxela mark"
    },
    "shots": [
      {
        "src": "/work/webxela/home.webp",
        "alt": "Webxela homepage: enterprise IT and AI engineering"
      },
      {
        "src": "/work/webxela/services.webp",
        "alt": "Service cards on the mint ground"
      },
      {
        "src": "/work/webxela/disciplines.webp",
        "alt": "Core disciplines with spec tags"
      },
      {
        "src": "/work/webxela/cta.webp",
        "alt": "Closing call to action and stats"
      }
    ],
    "phones": [
      {
        "src": "/work/webxela/phone.webp",
        "alt": "Webxela homepage on a phone"
      }
    ],
    "campaign": [
      {
        "kicker": "AI agents",
        "headline": "Agents that ship, not demos.",
        "cta": "Book a meeting"
      },
      {
        "kicker": "Cloud",
        "headline": "99.99% is a design decision.",
        "cta": "Talk to an engineer"
      },
      {
        "kicker": "SaaS",
        "headline": "MVP in four weeks.",
        "cta": "Start a project"
      }
    ],
    "caseStudy": "https://uimitra.com/work/webxela"
  },
  {
    "slug": "yatri-cloud",
    "name": "Yatri Cloud",
    "sector": "EdTech / Cloud certification",
    "url": "https://www.yatricloud.com/",
    "disciplines": [
      "Identity",
      "Website",
      "Product UI",
      "Social"
    ],
    "summary": "The cloud certification platform I founded: practice tests, training and exam vouchers.",
    "theme": {
      "bg": "#007CFF",
      "fg": "#FFFFFF",
      "accent": "#FFFFFF",
      "soft": "#FFFFFF"
    },
    "palette": [
      {
        "name": "Yatri Blue",
        "hex": "#007CFF",
        "role": "The one accent: main buttons, links, header panels"
      },
      {
        "name": "Ink",
        "hex": "#171717",
        "role": "Text"
      },
      {
        "name": "White",
        "hex": "#FFFFFF",
        "role": "Pages and cards"
      },
      {
        "name": "Canvas",
        "hex": "#FAFAFA",
        "role": "App background behind cards"
      },
      {
        "name": "Hairline",
        "hex": "#E5E5E5",
        "role": "Borders and dividers"
      }
    ],
    "type": {
      "display": "Bricolage Grotesque",
      "text": "Inter Tight",
      "weight": 700
    },
    "logo": {
      "src": "/work/yatri/logo.png",
      "white": "/work/yatri/logo-white.png",
      "alt": "Yatri Cloud logo"
    },
    "campaign": [
      {
        "kicker": "AWS · Azure · Google Cloud",
        "headline": "Get discounted certification vouchers.",
        "cta": "Book a slot"
      },
      {
        "kicker": "Always free",
        "headline": "Practice tests and study guides stay free.",
        "cta": "Start a practice test"
      },
      {
        "kicker": "Community",
        "headline": "50,000 Yatris and counting.",
        "cta": "Join the community"
      }
    ],
    "wordmark": [
      "Yatri",
      "Cloud"
    ],
    "brand": "#007CFF",
    "caseStudy": "https://uimitra.com/work/yatri-cloud"
  }
];
