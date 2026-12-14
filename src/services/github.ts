const CACHE_KEY = 'nandana-github-profile-v1'
const CACHE_TIME = 1000 * 60 * 30

export type GitHubProfile = { public_repos: number; followers: number; following: number }
export type GitHubRepo = { name: string; html_url: string; description: string | null; language: string | null; updated_at: string; stargazers_count: number }

export async function fetchGitHubData(): Promise<{ profile: GitHubProfile; repos: GitHubRepo[] }> {
  const cached = localStorage.getItem(CACHE_KEY)
  if (cached) {
    try {
      const value = JSON.parse(cached) as { at: number; data: { profile: GitHubProfile; repos: GitHubRepo[] } }
      if (Date.now() - value.at < CACHE_TIME) return value.data
    } catch { localStorage.removeItem(CACHE_KEY) }
  }
  const [profileResponse, repoResponse] = await Promise.all([
    fetch('https://api.github.com/users/R-Nandana'),
    fetch('https://api.github.com/users/R-Nandana/repos?sort=updated&per_page=6'),
  ])
  if (!profileResponse.ok || !repoResponse.ok) throw new Error('GitHub profile is temporarily unavailable')
  const data = { profile: await profileResponse.json() as GitHubProfile, repos: await repoResponse.json() as GitHubRepo[] }
  localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }))
  return data
}
