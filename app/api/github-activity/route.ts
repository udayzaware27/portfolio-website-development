import type { GitHubActivity, GitHubContribution, GitHubRepository } from '@/lib/github'

export const runtime = 'nodejs'

const username = 'udayzaware27'
const requestHeaders = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
}

interface GitHubProfileResponse {
  login: string
  name: string | null
  html_url: string
  public_repos: number
  followers: number
}

interface GitHubRepositoryResponse {
  id: number
  name: string
  html_url: string
  description: string | null
  stargazers_count: number
  language: string | null
  pushed_at: string | null
}

interface ContributionResponse {
  contributions: GitHubContribution[]
}

function toRepository(repository: GitHubRepositoryResponse): GitHubRepository {
  return {
    id: repository.id,
    name: repository.name,
    url: repository.html_url,
    description: repository.description,
    stars: repository.stargazers_count,
    language: repository.language,
    pushedAt: repository.pushed_at,
  }
}

export async function GET(request: Request) {
  try {
    const forceRefresh = new URL(request.url).searchParams.get('fresh') === '1'
    const fetchProviders = (refresh: boolean) => {
      const options = {
        headers: refresh ? { ...requestHeaders, 'Cache-Control': 'no-cache' } : requestHeaders,
        signal: AbortSignal.timeout(10000),
        ...(refresh ? { cache: 'no-store' as const } : { next: { revalidate: 300 } }),
      }

      return Promise.all([
        fetch(`https://api.github.com/users/${username}`, options),
        fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`, options),
        fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`, options),
      ])
    }

    let providerResponses: [Response, Response, Response]
    try {
      providerResponses = await fetchProviders(forceRefresh)
      if (forceRefresh && providerResponses.some(response => !response.ok)) {
        providerResponses = await fetchProviders(false)
      }
    } catch (error) {
      if (!forceRefresh) throw error
      providerResponses = await fetchProviders(false)
    }

    const [profileResponse, repositoriesResponse, contributionsResponse] = providerResponses

    if (!profileResponse.ok || !repositoriesResponse.ok || !contributionsResponse.ok) {
      console.error('GitHub activity provider returned an unsuccessful response.', {
        profile: profileResponse.status,
        repositories: repositoriesResponse.status,
        contributions: contributionsResponse.status,
      })
      return Response.json({ error: 'GitHub activity is temporarily unavailable.' }, { status: 502 })
    }

    const [profile, repositories, contributionData] = await Promise.all([
      profileResponse.json() as Promise<GitHubProfileResponse>,
      repositoriesResponse.json() as Promise<GitHubRepositoryResponse[]>,
      contributionsResponse.json() as Promise<ContributionResponse>,
    ])

    const languages = new Map<string, number>()
    for (const repository of repositories) {
      if (repository.language) {
        languages.set(repository.language, (languages.get(repository.language) ?? 0) + 1)
      }
    }

    const normalizedRepositories = repositories.map(toRepository)
    const contributions = contributionData.contributions
    const data: GitHubActivity = {
      profile: {
        name: profile.name || profile.login,
        login: profile.login,
        url: profile.html_url,
        publicRepos: profile.public_repos,
        followers: profile.followers,
      },
      stats: {
        stars: repositories.reduce((total, repository) => total + repository.stargazers_count, 0),
        contributions: contributions.reduce((total, day) => total + day.count, 0),
      },
      languages: [...languages.entries()]
        .map(([name, count]) => ({ name, repositories: count }))
        .sort((a, b) => b.repositories - a.repositories),
      recentRepositories: [...normalizedRepositories]
        .sort((a, b) => (b.pushedAt ?? '').localeCompare(a.pushedAt ?? ''))
        .slice(0, 5),
      contributions,
    }

    return Response.json(data)
  } catch (error) {
    console.error('Unable to load GitHub activity.', error)
    return Response.json({ error: 'GitHub activity is temporarily unavailable.' }, { status: 502 })
  }
}
