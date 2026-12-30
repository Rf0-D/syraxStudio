import { defineConfig } from 'astro/config';

const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserSite = owner && repo?.toLowerCase() === `${owner.toLowerCase()}.github.io`;
const site = process.env.SITE_URL || (owner ? `https://${owner}.github.io` : undefined);
const base = process.env.BASE_PATH ?? (repo && !isUserSite ? `/${repo}` : '/');

export default defineConfig({
  output: 'static',
  site,
  base,
  trailingSlash: 'always',
});
