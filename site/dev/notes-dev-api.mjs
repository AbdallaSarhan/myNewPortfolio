// Dev-only API so /write can read and save notes straight to src/content/notes
// while `npm run dev` is running. It is never part of the production build
// (apply: "serve"); in production /write talks to GitHub instead.
import fs from "node:fs/promises";
import path from "node:path";

const ID = /^[a-z0-9][a-z0-9-]{0,80}$/;

export default function notesDevApi() {
  return {
    name: "notes-dev-api",
    apply: "serve",
    configureServer(server) {
      const dir = path.join(server.config.root, "src/content/notes");

      server.middlewares.use("/__notes", async (req, res) => {
        const send = (status, body) => {
          res.statusCode = status;
          res.setHeader("content-type", "application/json");
          res.end(JSON.stringify(body));
        };

        try {
          const id = decodeURIComponent((req.url || "/").split("?")[0].replace(/^\/+|\/+$/g, ""));

          // GET /__notes → every note
          if (req.method === "GET" && id === "") {
            await fs.mkdir(dir, { recursive: true });
            const names = (await fs.readdir(dir)).filter((n) => n.endsWith(".md"));
            const notes = await Promise.all(names.map((n) => readNote(dir, n.slice(0, -3))));
            return send(200, notes);
          }

          if (!ID.test(id)) return send(400, { message: "Invalid note id" });
          const file = path.join(dir, `${id}.md`);

          // GET /__notes/:id → one note
          if (req.method === "GET") {
            try {
              return send(200, await readNote(dir, id));
            } catch {
              return send(404, { message: "Not found" });
            }
          }

          // PUT /__notes/:id  { raw, sha? } → create (no sha) or update (sha must match)
          if (req.method === "PUT") {
            const { raw, sha } = JSON.parse(await readBody(req));
            if (typeof raw !== "string") return send(400, { message: "Missing note content" });

            const current = await fs.stat(file).catch(() => null);
            if (!sha && current) return send(409, { message: "A note with this name already exists" });
            if (sha && current && String(current.mtimeMs) !== sha) {
              return send(409, { message: "This note changed on disk since you opened it" });
            }

            await fs.mkdir(dir, { recursive: true });
            await fs.writeFile(file, raw, "utf8");
            const stat = await fs.stat(file);
            return send(200, { sha: String(stat.mtimeMs) });
          }

          return send(405, { message: "Method not allowed" });
        } catch (err) {
          return send(500, { message: String(err?.message || err) });
        }
      });
    },
  };
}

async function readNote(dir, id) {
  const file = path.join(dir, `${id}.md`);
  const [raw, stat] = await Promise.all([fs.readFile(file, "utf8"), fs.stat(file)]);
  return { id, raw, sha: String(stat.mtimeMs) };
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
      if (data.length > 2_000_000) reject(new Error("Note too large"));
    });
    req.on("end", () => resolve(data));
    req.on("error", reject);
  });
}
