// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';

// GitHub Pages（项目页）：
// https://hu-qi.github.io/lawsofsoftwareengineering/
const githubPagesBase = '/lawsofsoftwareengineering';

export default defineConfig({
  site: isGitHubActions ? 'https://hu-qi.github.io' : undefined,
  base: isGitHubActions ? githubPagesBase : undefined,
});
