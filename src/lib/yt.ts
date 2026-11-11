import "server-only";
import { cacheLife } from "next/cache";
import { videos as snapshotVideos } from "./youtube";

/*
  Live YouTube data (public Data API v3, key in YT_API_KEY).
  Cached with "use cache" + cacheLife("hours"): pages stay static and refresh
  themselves every few hours. If the key is missing or the API fails, the
  snapshot in ./youtube.ts (from `npm run sync:youtube`) is used instead.

  Only strong items are returned: videos under MIN_VIEWS are dropped so the
  site never shows a low-view tile.
*/

const CHANNEL_ID = "UC0-tQsJ6S9mp2FYiaunFCYw";
const UPLOADS = "UU0-tQsJ6S9mp2FYiaunFCYw";
export const MIN_VIEWS = 5000;

export type YTVideo = { id: string; title: string; views: number; likes: number; date: string; short: boolean };
export type YTData = {
  live: boolean;
  subs: number;
  views: number;
  videoCount: number;
  top: YTVideo[]; // most viewed long-form videos, >= MIN_VIEWS
  latest: YTVideo[]; // newest long-form videos that already cleared MIN_VIEWS
  updated: string;
};

const API = "https://www.googleapis.com/youtube/v3";

function seconds(iso: string) {
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  return m ? +(m[1] ?? 0) * 3600 + +(m[2] ?? 0) * 60 + +(m[3] ?? 0) : 0;
}
// Titles on the channel carry emoji; the site's copy rules keep them out.
const clean = (t: string) => t.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "").replace(/\s{2,}/g, " ").trim();

function fallback(): YTData {
  const v = snapshotVideos.map((x) => ({ id: x.id, title: x.title, views: x.views, likes: x.likes, date: x.date, short: false }));
  return { live: false, subs: 12700, views: 936014, videoCount: 194, top: v.filter((x) => x.views >= MIN_VIEWS), latest: [], updated: "snapshot" };
}

async function get<T>(path: string, key: string): Promise<T> {
  const res = await fetch(`${API}/${path}&key=${key}`);
  if (!res.ok) throw new Error(`YouTube API ${res.status}`);
  return res.json() as Promise<T>;
}

export async function getYouTube(): Promise<YTData> {
  "use cache";
  cacheLife("hours");

  const key = process.env.YT_API_KEY;
  if (!key) return fallback();
  try {
    const ch = await get<{ items: { statistics: { subscriberCount: string; viewCount: string; videoCount: string } }[] }>(
      `channels?part=statistics&id=${CHANNEL_ID}`, key);
    const st = ch.items[0].statistics;

    const pl = await get<{ items: { contentDetails: { videoId: string } }[] }>(
      `playlistItems?part=contentDetails&maxResults=50&playlistId=${UPLOADS}`, key);
    const ids = pl.items.map((i) => i.contentDetails.videoId).join(",");

    const vs = await get<{ items: { id: string; snippet: { title: string; publishedAt: string }; statistics: { viewCount?: string; likeCount?: string }; contentDetails: { duration: string } }[] }>(
      `videos?part=snippet,statistics,contentDetails&id=${ids}`, key);

    const all: YTVideo[] = vs.items.map((v) => ({
      id: v.id,
      title: clean(v.snippet.title),
      views: +(v.statistics.viewCount ?? 0),
      likes: +(v.statistics.likeCount ?? 0),
      date: v.snippet.publishedAt.slice(0, 10),
      short: seconds(v.contentDetails.duration) <= 60,
    }));
    const strong = all.filter((v) => !v.short && v.views >= MIN_VIEWS);

    return {
      live: true,
      subs: +st.subscriberCount,
      views: +st.viewCount,
      videoCount: +st.videoCount,
      top: [...strong].sort((a, b) => b.views - a.views).slice(0, 12),
      latest: [...strong].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6),
      updated: new Date().toISOString().slice(0, 10),
    };
  } catch {
    return fallback();
  }
}
