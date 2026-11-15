// @ts-check
import { defineConfig } from "astro/config";
import notesDevApi from "./dev/notes-dev-api.mjs";

// https://astro.build/config
export default defineConfig({
  vite: {
    // Lets /write save notes to local files during `npm run dev` (dev only)
    plugins: [notesDevApi()],
  },
});
