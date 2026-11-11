/*
  Artwork from YCART (github.com/YatharthChauhan2362/ycart.github.io).
  Titles, mediums and dates are copied from that site. Images live in /public/art.
  Ordered by date drawn.
*/

export type Medium = "Pencil" | "Colour pencil" | "Digital";

export type Artwork = {
  slug: string;
  title: string;
  medium: Medium;
  date: string; // as written on YCART
  year: 2020 | 2021;
  w: number;
  h: number;
};

export const artworks: Artwork[] = [
  { slug: "mask", title: "Stay Home Stay Safe", medium: "Pencil", date: "22 Mar 2020", year: 2020, w: 1655, h: 1800 },
  { slug: "girl", title: "Random Girl Portrait", medium: "Pencil", date: "8 Apr 2020", year: 2020, w: 1800, h: 1766 },
  { slug: "first-digital-sketch-of-my-mother-digital-3", title: "My Mother", medium: "Digital", date: "11 Apr 2020", year: 2020, w: 1350, h: 1800 },
  { slug: "actress-ananya-pandey", title: "Ananya Panday", medium: "Pencil", date: "14 Apr 2020", year: 2020, w: 1315, h: 1800 },
  { slug: "father", title: "My Father", medium: "Pencil", date: "15 Apr 2020", year: 2020, w: 1304, h: 1800 },
  { slug: "ganesha", title: "Lord Ganesha", medium: "Pencil", date: "1 May 2020", year: 2020, w: 1124, h: 1800 },
  { slug: "mother-day", title: "Mother's Day", medium: "Pencil", date: "10 May 2020", year: 2020, w: 1115, h: 1800 },
  { slug: "myself", title: "Myself", medium: "Pencil", date: "24 Jul 2020", year: 2020, w: 1177, h: 1800 },
  { slug: "hanuman", title: "Lord Hanuman", medium: "Pencil", date: "28 Jul 2020", year: 2020, w: 1351, h: 1800 },
  { slug: "abstract-girl-face", title: "Abstract Girl Face", medium: "Colour pencil", date: "3 Aug 2020", year: 2020, w: 1351, h: 1800 },
  { slug: "lion", title: "Creative Lion", medium: "Colour pencil", date: "27 Aug 2020", year: 2020, w: 1349, h: 1800 },
  { slug: "creative", title: "A Meaningful Sketch", medium: "Pencil", date: "8 Sep 2020", year: 2020, w: 1373, h: 1800 },
  { slug: "creative-girl-face", title: "Girl in a Hat", medium: "Colour pencil", date: "14 Sep 2020", year: 2020, w: 1349, h: 1800 },
  { slug: "taqdir-icedish-bharuch", title: "Taqdir Ice Dish Gola", medium: "Colour pencil", date: "14 Sep 2020", year: 2020, w: 1347, h: 1800 },
  { slug: "unique-girl", title: "Unique Girl Face", medium: "Colour pencil", date: "2 Oct 2020", year: 2020, w: 1439, h: 1800 },
  { slug: "cat", title: "Colourful Cat", medium: "Colour pencil", date: "5 Oct 2020", year: 2020, w: 1800, h: 1349 },
  { slug: "jay-mataji", title: "Jay Mataji", medium: "Colour pencil", date: "17 Oct 2020", year: 2020, w: 1800, h: 1350 },
  { slug: "mahadev", title: "Mahashivratri", medium: "Pencil", date: "11 Mar 2021", year: 2021, w: 1347, h: 1800 },
  { slug: "ganesh-art", title: "Creative Ganesha", medium: "Pencil", date: "14 Dec 2021", year: 2021, w: 1325, h: 1800 },
];

/* The digital sketch of his mother, saved at three points while drawing. */
export const process = [
  { slug: "first-digital-sketch-of-my-mother-digital-1", label: "Outline", w: 1350, h: 1800 },
  { slug: "first-digital-sketch-of-my-mother-digital-2", label: "Shading", w: 1479, h: 1800 },
  { slug: "first-digital-sketch-of-my-mother-digital-3", label: "Colour", w: 1350, h: 1800 },
];

export const artSrc = (slug: string) => `/art/${slug}.jpg`;
export const artInstagram = "https://www.instagram.com/ycart.studio/";

/* Best first: the pieces Yatharth picked to lead the page. */
export const featured = ["cat", "hanuman", "ganesha", "unique-girl", "creative-girl-face", "lion", "mahadev", "jay-mataji", "abstract-girl-face", "creative"];
export const bestFirst: Artwork[] = [
  ...featured.map((s) => artworks.find((a) => a.slug === s)!),
  ...artworks.filter((a) => !featured.includes(a.slug)),
];
