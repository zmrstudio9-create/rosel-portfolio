(() => {
  const config = window.ROZEL_CONFIG;
  const fallback = window.ROZEL_REPO_FALLBACK;

  function createRepoCard(repo) {
    const article = document.createElement("article");
    article.className = "repo-card";

    const label = document.createElement("span");
    label.textContent = "Public repository";
    const title = document.createElement("h3");
    const link = document.createElement("a");
    link.href = repo.html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = repo.name;
    link.setAttribute("aria-label", `${repo.name} on GitHub`);
    title.append(link);

    const description = document.createElement("p");
    description.textContent = repo.description || "No repository description provided.";
    const footer = document.createElement("footer");
    const language = document.createElement("span");
    language.textContent = repo.language || "Various";
    const stars = document.createElement("span");
    stars.textContent = `★ ${repo.stargazers_count || 0}`;
    footer.append(language, stars);
    article.append(label, title, description, footer);
    return article;
  }

  function renderRepositories(repositories, statusText) {
    const grid = document.getElementById("repoGrid");
    const status = document.getElementById("githubStatus");
    if (!grid || !status) return;
    grid.replaceChildren(...repositories.slice(0, 6).map(createRepoCard));
    status.textContent = statusText;
  }

  async function loadRepositories() {
    const username = config.githubUsername;
    const account = document.getElementById("githubAccount");
    if (account) account.textContent = `@${username}`;

    try {
      const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`, {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
      const repos = (await response.json()).filter((repo) => !repo.fork);
      const featured = new Set(config.featuredRepositories.map((name) => name.toLowerCase()));
      repos.sort((a, b) => {
        const aFeatured = featured.has(a.name.toLowerCase());
        const bFeatured = featured.has(b.name.toLowerCase());
        if (aFeatured !== bFeatured) return aFeatured ? -1 : 1;
        return new Date(b.updated_at) - new Date(a.updated_at);
      });
      if (!repos.length) throw new Error("No public repositories found");
      renderRepositories(repos, `${repos.length} public repos · live GitHub data`);
    } catch (error) {
      renderRepositories(fallback, "Fallback data · GitHub is temporarily unavailable");
    }
  }

  document.addEventListener("DOMContentLoaded", loadRepositories);
})();
