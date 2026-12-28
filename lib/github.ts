export interface GitHubRepository {
  id: number
  name: string
  url: string
  description: string | null
  stars: number
  language: string | null
  pushedAt: string | null
}

export interface GitHubContribution {
  date: string
  count: number
  level: number
}

export interface GitHubActivity {
  profile: {
    name: string
    login: string
    url: string
    publicRepos: number
    followers: number
  }
  stats: {
    stars: number
    contributions: number
  }
  languages: Array<{ name: string; repositories: number }>
  recentRepositories: GitHubRepository[]
  contributions: GitHubContribution[]
}
