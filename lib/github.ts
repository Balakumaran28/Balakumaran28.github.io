export interface GitHubRepo {
  id: number
  name: string
  full_name: string
  html_url: string
  description: string | null
  language: string | null
  topics: string[]
  stargazers_count: number
  updated_at: string
  homepage: string | null
}

const API_URL = 'https://api.github.com/users/Balakumaran28/repos?type=public&sort=updated&direction=desc&per_page=100'
const CACHE_KEY = 'balakumaran-github-repos-v1'
const CACHE_TTL = 10 * 60 * 1000

export async function fetchPublicRepos(forceRefresh = false): Promise<GitHubRepo[]> {
  if (typeof window !== 'undefined' && !forceRefresh) {
    const cached = window.sessionStorage.getItem(CACHE_KEY)
    if (cached) {
      const parsed = JSON.parse(cached) as { savedAt: number; repos: GitHubRepo[] }
      if (Date.now() - parsed.savedAt < CACHE_TTL) return parsed.repos
    }
  }

  const response = await fetch(API_URL, { headers: { Accept: 'application/vnd.github+json' } })
  if (!response.ok) throw new Error(response.status === 403 ? 'GitHub is rate-limiting this request.' : 'GitHub repositories could not be loaded.')
  const repos = (await response.json()) as GitHubRepo[]
  if (typeof window !== 'undefined') window.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), repos }))
  return repos
}
