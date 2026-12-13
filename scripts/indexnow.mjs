/*
  Tells Bing, Yandex, Seznam and Naver (IndexNow) that every page in the live sitemap changed,
  so they recrawl within minutes. ChatGPT search and Copilot read Bing's index.
  Run after a deploy: npm run indexnow. The key file is public/c4f7bd8ae0654bfd9746568894684faf.txt.
*/
const HOST = "www.yatharthchauhan.me";
const KEY = "c4f7bd8ae0654bfd9746568894684faf";
const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} for ${urlList.length} URLs`);
