module.exports = async function projects(req, res) {
  try {
    const response = await fetch("https://api.github.com/users/Bumblebee-byte/repos?sort=pushed&direction=desc&per_page=100", {
      headers: { "User-Agent": "Prashant-Lakhlan-Portfolio" },
      signal: AbortSignal.timeout(6000)
    });
    if (!response.ok) throw new Error("GitHub unavailable");
    const repos = await response.json();
    const items = repos.filter(r =>
      r.private === false && !r.archived && !r.fork && !r.disabled &&
      r.owner.login.toLowerCase() === "bumblebee-byte" &&
      /^[a-z0-9_.-]+$/i.test(r.name) && r.name !== "prashant-lakhlan-portfolio" &&
      Number.isFinite(Date.parse(r.pushed_at))
    ).slice(0, 5).map(r => ({name:r.name, language:r.language, pushed:r.pushed_at}));
    res.setHeader("Cache-Control","public, max-age=0, s-maxage=120, stale-while-revalidate=300");
    res.status(200).json(items);
  } catch {
    res.status(503).json([]);
  }
};
