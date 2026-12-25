import { db } from "./db.js";

/* =========================================================
   BLOG
   Articles live in the `blogPost` collection, edited in the
   admin under Blog -> Articles. Only "Published" articles
   reach the site; a Draft stays in the admin.
========================================================= */

// BLOG_PREVIEW_DRAFTS=1 (set only on a local preview server, never on Vercel)
// shows Draft articles too, so the owner can check a new article before it
// goes live.
const PREVIEW = process.env.BLOG_PREVIEW_DRAFTS === "1";
const isPublished = (post) => PREVIEW || (post.status || "Published") === "Published";

/** "2026-12-11" or a Date -> a sortable time; undated articles sort last. */
const timeOf = (post) => {
  const value = post.publishedAt || post.createdAt;
  const time = value ? new Date(value).getTime() : NaN;
  return Number.isNaN(time) ? 0 : time;
};

export async function getPublishedPosts() {
  try {
    const rows = await db.blogPost.findMany({});
    return rows.filter(isPublished).sort((a, b) => timeOf(b) - timeOf(a));
  } catch (error) {
    console.error("[blog] load failed:", error.message);
    return [];
  }
}

export async function getPublishedPost(slug) {
  const post = await db.blogPost.findFirst({ where: { slug } }).catch(() => null);
  return post && isPublished(post) ? post : null;
}

export function formatPostDate(post) {
  const time = timeOf(post);
  if (!time) return "";
  return new Date(time).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export function postIsoDate(post) {
  const time = timeOf(post);
  return time ? new Date(time).toISOString() : undefined;
}

/** Rough reading time from the body text. */
export function readingMinutes(post) {
  const words = String(post.body ?? "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
