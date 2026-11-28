/** Where /write loads and saves notes: local files in dev, the GitHub repo in production. */

export type StoredNote = { id: string; raw: string; sha: string };

export interface NoteStorage {
  kind: "local" | "github";
  label: string;
  list(): Promise<StoredNote[]>;
  get(id: string): Promise<StoredNote>;
  /** Create (no sha) or update (sha from the last load/save). Returns the new sha. */
  save(id: string, raw: string, sha?: string): Promise<string>;
}

export class StorageError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

/* ---------------- local files (npm run dev) ---------------- */

export const localStorageBackend: NoteStorage = {
  kind: "local",
  label: "local files",
  async list() {
    return request("/__notes/");
  },
  async get(id) {
    return request(`/__notes/${encodeURIComponent(id)}`);
  },
  async save(id, raw, sha) {
    const res = await request(`/__notes/${encodeURIComponent(id)}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ raw, sha }),
    });
    return res.sha;
  },
};

/* ---------------- GitHub (deployed site) ---------------- */

export type GitHubConfig = { owner: string; repo: string; branch: string; dir: string; token: string };

export function githubBackend(c: GitHubConfig): NoteStorage {
  const api = "https://api.github.com";
  const contents = `${api}/repos/${c.owner}/${c.repo}/contents/${c.dir}`;
  const ref = `ref=${encodeURIComponent(c.branch)}`;
  const headers = {
    Authorization: `Bearer ${c.token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  const get = async (id: string): Promise<StoredNote> => {
    const file = await request(`${contents}/${encodeURIComponent(id)}.md?${ref}`, { headers });
    return { id, raw: fromBase64(file.content), sha: file.sha };
  };

  return {
    kind: "github",
    label: `github · ${c.branch}`,
    get,
    async list() {
      let items: { type: string; name: string }[];
      try {
        items = await request(`${contents}?${ref}`, { headers });
      } catch (err) {
        if (err instanceof StorageError && err.status === 404) return [];
        throw err;
      }
      const files = items.filter((i) => i.type === "file" && i.name.endsWith(".md"));
      return Promise.all(files.map((f) => get(f.name.slice(0, -3))));
    },
    async save(id, raw, sha) {
      const res = await request(`${contents}/${encodeURIComponent(id)}.md`, {
        method: "PUT",
        headers,
        body: JSON.stringify({
          message: `notes: ${sha ? "update" : "add"} ${id}`,
          content: toBase64(raw),
          branch: c.branch,
          ...(sha ? { sha } : {}),
        }),
      });
      return res.content.sha;
    },
  };
}

/** Checks the token can reach the repo. Throws StorageError if not. */
export async function verifyGitHub(c: GitHubConfig): Promise<void> {
  const repo = await request(`https://api.github.com/repos/${c.owner}/${c.repo}`, {
    headers: { Authorization: `Bearer ${c.token}`, Accept: "application/vnd.github+json" },
  });
  if (repo.permissions && repo.permissions.push === false) {
    throw new StorageError(403, "This token can read the repo but can't write to it.");
  }
}

/* ---------------- helpers ---------------- */

async function request(url: string, init: RequestInit = {}) {
  const res = await fetch(url, { cache: "no-store", ...init });
  if (!res.ok) {
    let message = res.statusText;
    try {
      message = (await res.json()).message || message;
    } catch {
      /* not JSON */
    }
    throw new StorageError(res.status, message);
  }
  return res.json();
}

function toBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

function fromBase64(b64: string): string {
  const binary = atob(b64.replace(/\s/g, ""));
  return new TextDecoder().decode(Uint8Array.from(binary, (ch) => ch.charCodeAt(0)));
}
