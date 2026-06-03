import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));
const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isUserSite = repoName?.toLowerCase().endsWith(".github.io");
const githubPagesBasePath = process.env.GITHUB_ACTIONS && repoName && !isUserSite ? `/${repoName}` : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  assetPrefix: githubPagesBasePath,
  basePath: githubPagesBasePath,
  output: "export",
  trailingSlash: true,
  turbopack: {
    root: projectRoot
  }
};

export default nextConfig;
