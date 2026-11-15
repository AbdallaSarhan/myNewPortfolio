/** Where /write saves notes on the deployed site (via the GitHub API). */
export const writerRepo = {
  owner: "AbdallaSarhan",
  repo: "myNewPortfolio",
  /** Default branch to commit to. Can be changed on the sign-in screen. */
  branch: "main",
  /** Notes folder, relative to the repo root */
  dir: "site/src/content/notes",
};
