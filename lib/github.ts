import { GitHubRepo } from "@/types";
import { ROZEL_CONFIG } from "@/data/config";

export const GITHUB_FALLBACK_REPOS: GitHubRepo[] = [
  {
    name: "rosel-portfolio",
    description: "Next.js, React, TypeScript, and Tailwind CSS portfolio showcasing creative technology and IT systems.",
    html_url: "https://github.com/zmrstudio9-create/rosel-portfolio",
    language: "TypeScript",
    stargazers_count: 0,
    updated_at: new Date().toISOString(),
  },
];

export async function fetchGitHubRepos(): Promise<{ repos: GitHubRepo[]; isFallback: boolean; message: string }> {
  const username = ROZEL_CONFIG.githubUsername;

  try {
    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=30`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "Rozel-Portfolio-NextJS",
      },
      next: { revalidate: 3600 }, // ISR cache for 1 hour
    });

    if (!res.ok) {
      throw new Error(`GitHub API returned status ${res.status}`);
    }

    const data: GitHubRepo[] = await res.json();
    const filtered = data.filter((repo) => !repo.fork);

    const featured = new Set(ROZEL_CONFIG.featuredRepositories.map((name) => name.toLowerCase()));
    filtered.sort((a, b) => {
      const aFeatured = featured.has(a.name.toLowerCase());
      const bFeatured = featured.has(b.name.toLowerCase());
      if (aFeatured !== bFeatured) return aFeatured ? -1 : 1;
      return new Date(b.updated_at || 0).getTime() - new Date(a.updated_at || 0).getTime();
    });

    if (filtered.length === 0) {
      return { repos: GITHUB_FALLBACK_REPOS, isFallback: true, message: "Local fallback repository" };
    }

    return {
      repos: filtered.slice(0, 6),
      isFallback: false,
      message: `${filtered.length} public repositories · Live GitHub synchronization`,
    };
  } catch (error) {
    console.warn("Failed to fetch live GitHub repos, using fallback:", error);
    return {
      repos: GITHUB_FALLBACK_REPOS,
      isFallback: true,
      message: "Fallback data · GitHub API temporarily unavailable",
    };
  }
}
