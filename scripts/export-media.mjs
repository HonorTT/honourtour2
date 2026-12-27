import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";
import sharp from "sharp";

import { MEDIA_WIDTHS } from "../src/lib/mediaSizes.js";

/* =========================================================
   EXPORT UPLOADED MEDIA TO STATIC FILES (runs before build)
   Admin uploads live in MongoDB and were served by
   /api/media/<id>: one full-size file for every screen, and
   a slow first request (a cold function plus a database
   read). This writes each picture into public/m/ at a few
   widths, so phones get a small file straight from the CDN.

     public/m/<id>.webp        the stored picture as it is
     public/m/<id>-<w>.webp    resized copies (MEDIA_WIDTHS)

   SiteImage points uploaded pictures at these files. A
   picture uploaded after the last deploy has no file yet;
   next.config.mjs rewrites that miss to /api/media/<id>, so
   it still shows, just at full size, until the next deploy.

   If the database cannot be reached the build carries on:
   every picture then falls back to /api/media the same way.
========================================================= */

dotenv.config({ path: [".env.local", ".env"], quiet: true });

const OUT = path.join(process.cwd(), "public", "m");
const QUALITY = 62;

async function main() {
  if (!process.env.MONGODB_URI) {
    console.warn("[export-media] MONGODB_URI is not set; skipping (pictures fall back to /api/media).");
    return;
  }

  const { getCollection, client } = await import("../src/lib/mongodb.js");
  fs.mkdirSync(OUT, { recursive: true });

  const media = await getCollection("media");
  const ids = (await media.find({}, { projection: { _id: 1 } }).toArray()).map((d) => d._id);

  const need = (id) => [`${id}.webp`, ...MEDIA_WIDTHS.map((w) => `${id}-${w}.webp`)].some((f) => !fs.existsSync(path.join(OUT, f)));
  const todo = ids.filter((id) => /^[a-f0-9]{32}$/.test(id) && need(id));

  let done = 0;
  const queue = [...todo];
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      while (queue.length) {
        const id = queue.shift();
        const doc = await media.findOne({ _id: id });
        if (!doc?.data) continue;
        const original = Buffer.isBuffer(doc.data) ? doc.data : Buffer.from(doc.data.buffer ?? doc.data);
        fs.writeFileSync(path.join(OUT, `${id}.webp`), original);
        for (const width of MEDIA_WIDTHS) {
          // withoutEnlargement: a small logo stays its own size under every name.
          const out = await sharp(original).resize({ width, withoutEnlargement: true }).webp({ quality: QUALITY }).toBuffer();
          fs.writeFileSync(path.join(OUT, `${id}-${width}.webp`), out);
        }
        done += 1;
      }
    }),
  );

  console.log(`[export-media] ${ids.length} pictures, ${done} written, ${ids.length - todo.length} already present.`);
  await client.close();
}

main()
  .catch((error) => console.warn("[export-media] skipped:", error.message))
  .finally(() => process.exit(0));
