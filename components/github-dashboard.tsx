'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowUpRight, GitBranch, GitCommitHorizontal, RefreshCw, Star, Users } from 'lucide-react'
import type { GitHubActivity, GitHubContribution, GitHubRepository } from '@/lib/github'

const languageColors = ['#ff765d', '#ffb08a', '#b69cff', '#f4c95d', '#f2a1a1']

function getWeeks(contributions: GitHubContribution[]) {
  if (!contributions.length) return []

  const firstDate = new Date(`${contributions[0].date}T00:00:00Z`)
  const padded = [
    ...Array.from({ length: firstDate.getUTCDay() }, () => null),
    ...contributions,
  ]
  const trailingDays = (7 - (padded.length % 7)) % 7
  padded.push(...Array.from({ length: trailingDays }, () => null))

  return Array.from({ length: padded.length / 7 }, (_, index) =>
    padded.slice(index * 7, index * 7 + 7),
  )
}

function formatMonth(date: string) {
  return new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`))
}

function formatPushedAt(date: string | null) {
  if (!date) return 'No pushes yet'

  return new Intl.DateTimeFormat('en', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date))
}

function RepositoryList({ repositories }: { repositories: GitHubRepository[] }) {
  return (
    <ul className="github-repository-list">
      {repositories.map(repository => (
        <li key={repository.id}>
          <a className="github-repository-link" href={repository.url} target="_blank" rel="noreferrer">
            <span className="github-repository-title">{repository.name}<ArrowUpRight aria-hidden="true" /></span>
            <span className="github-repository-description">{repository.description || 'A public project on GitHub.'}</span>
            <span className="github-repository-meta">
              {repository.language && <span><i className="github-language-dot" />{repository.language}</span>}
              <span><Star aria-hidden="true" />{repository.stars}</span>
              <time dateTime={repository.pushedAt ?? undefined}>{formatPushedAt(repository.pushedAt)}</time>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}

function ContributionCalendar({ data }: { data: GitHubActivity }) {
  const weeks = getWeeks(data.contributions)
  const weekdayLabels = ['Mon', 'Wed', 'Fri']
  const months = weeks.map(week => {
    const firstOfMonth = week.find(day => day?.date.slice(-2) === '01')
    return firstOfMonth ? formatMonth(firstOfMonth.date) : ''
  })

  return (
    <div className="github-calendar-panel github-depth-card reveal-item">
      <div className="github-calendar-heading">
        <h3>{data.stats.contributions.toLocaleString()} contributions in the last year</h3>
        <a href={`${data.profile.url}?tab=overview`} target="_blank" rel="noreferrer">View profile <ArrowUpRight aria-hidden="true" /></a>
      </div>
      {weeks.length ? (
        <div className="github-calendar-wrap">
          <div className="github-weekday-labels" aria-hidden="true">
            <span />
            {Array.from({ length: 7 }, (_, index) => (
              <span key={index}>{index % 2 === 1 ? weekdayLabels[(index - 1) / 2] : ''}</span>
            ))}
          </div>
          <div className="github-calendar-content">
            <div className="github-calendar-months" style={{ '--week-count': weeks.length } as CSSProperties} aria-hidden="true">
              {months.map((month, index) => month && <span key={`${month}-${index}`} style={{ gridColumn: index + 1 }}>{month}</span>)}
            </div>
            <div className="github-contribution-weeks" style={{ '--week-count': weeks.length } as CSSProperties}>
              {weeks.map((week, weekIndex) => (
                <div className="github-contribution-week" key={weekIndex}>
                  {week.map((day, dayIndex) => (
                    day ? (
                      <span
                        key={day.date}
                        className={`github-contribution-day level-${Math.max(0, Math.min(4, day.level))}`}
                        title={`${day.count} contributions on ${day.date}`}
                        aria-label={`${day.count} contributions on ${day.date}`}
                      />
                    ) : <span className="github-contribution-day is-empty" key={`empty-${weekIndex}-${dayIndex}`} aria-hidden="true" />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <p className="github-calendar-empty">Contribution history is not available yet.</p>
      )}
      <div className="github-calendar-legend" aria-hidden="true">
        <span>Less</span>
        {Array.from({ length: 5 }, (_, level) => <i className={`github-contribution-day level-${level}`} key={level} />)}
        <span>More</span>
      </div>
    </div>
  )
}

function GitHubDashboardContent({
  data,
  isRefreshing,
  onRefresh,
}: {
  data: GitHubActivity
  isRefreshing: boolean
  onRefresh: () => void
}) {
  const totalLanguageRepositories = data.languages.reduce((total, language) => total + language.repositories, 0)
  let languageStart = 0
  const languageSegments = data.languages.map((language, index) => {
    const start = languageStart
    languageStart += totalLanguageRepositories ? language.repositories / totalLanguageRepositories * 100 : 0
    return `${languageColors[index % languageColors.length]} ${start}% ${languageStart}%`
  })
  const languageDonutStyle = {
    background: languageSegments.length
      ? `conic-gradient(${languageSegments.join(', ')})`
      : 'conic-gradient(#28303d 0% 100%)',
  }

  return (
    <>
      <div className="github-profile-row reveal-item">
        <span className="github-profile-mark" aria-hidden="true"><GitBranch /></span>
        <div>
          <h3>{data.profile.name}</h3>
          <a href={data.profile.url} target="_blank" rel="noreferrer">@{data.profile.login} <ArrowUpRight aria-hidden="true" /></a>
        </div>
        <div className="github-profile-tools">
          <span className="github-live-indicator" aria-live="polite"><i />{isRefreshing ? 'UPDATING' : 'AUTO · 5 MIN'}</span>
          <button
            className="github-refresh-button"
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            aria-label={isRefreshing ? 'Updating GitHub activity' : 'Refresh GitHub activity'}
            title="Refresh GitHub activity now"
          >
            <RefreshCw className={isRefreshing ? 'is-spinning' : undefined} aria-hidden="true" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      <div className="github-stat-grid">
        <article className="github-stat-card github-depth-card reveal-item">
          <span>Public repositories</span><strong>{data.profile.publicRepos}</strong>
        </article>
        <article className="github-stat-card github-depth-card reveal-item">
          <span>Stars earned</span><strong>{data.stats.stars}</strong>
        </article>
        <article className="github-stat-card github-depth-card reveal-item">
          <span>Followers</span><strong>{data.profile.followers}</strong>
        </article>
        <article className="github-stat-card github-depth-card reveal-item">
          <span>Contributions, last year</span><strong>{data.stats.contributions.toLocaleString()}</strong>
        </article>
      </div>

      <div className="github-feature-grid">
        <section className="github-language-panel github-depth-card reveal-item" aria-labelledby="github-languages-heading">
          <div className="github-panel-heading">
            <div><span className="github-panel-kicker">BY REPOSITORY</span><h3 id="github-languages-heading">Primary languages</h3></div>
          </div>
          {data.languages.length ? (
            <div className="github-language-content">
              <div className="github-language-donut" style={languageDonutStyle}>
                <div><strong>{data.languages.length}</strong><span>languages</span></div>
              </div>
              <ul className="github-language-list">
                {data.languages.slice(0, 5).map((language, index) => (
                  <li key={language.name}>
                    <i style={{ background: languageColors[index % languageColors.length] }} />
                    <span>{language.name}</span>
                    <b>{totalLanguageRepositories ? Math.round(language.repositories / totalLanguageRepositories * 100) : 0}%</b>
                  </li>
                ))}
              </ul>
            </div>
          ) : <p className="github-empty-message">Language data is not available yet.</p>}
        </section>

        <section className="github-recent-panel github-depth-card reveal-item" aria-labelledby="github-recent-heading">
          <div className="github-panel-heading">
            <div><span className="github-panel-kicker">FRESHLY PUSHED</span><h3 id="github-recent-heading">Recent repositories</h3></div>
            <GitCommitHorizontal aria-hidden="true" />
          </div>
          {data.recentRepositories.length
            ? <RepositoryList repositories={data.recentRepositories.slice(0, 4)} />
            : <p className="github-empty-message">Recent repositories are not available yet.</p>}
        </section>
      </div>

      <ContributionCalendar data={data} />
    </>
  )
}

export default function GitHubDashboard() {
  const [data, setData] = useState<GitHubActivity | null>(null)
  const [error, setError] = useState(false)
  const [refreshError, setRefreshError] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)
  const [forceRefresh, setForceRefresh] = useState(false)

  function refreshActivity() {
    setError(false)
    setRefreshError(false)
    setIsRefreshing(true)
    setForceRefresh(true)
    setRefreshKey(value => value + 1)
  }

  useEffect(() => {
    const controller = new AbortController()

    async function loadActivity() {
      try {
        const response = await fetch(`/api/github-activity${forceRefresh ? '?fresh=1' : ''}`, {
          cache: 'no-store',
          signal: controller.signal,
        })
        if (!response.ok) throw new Error('GitHub activity could not be loaded.')
        const activity = await response.json() as GitHubActivity
        setData(activity)
        setError(false)
        setRefreshError(false)
      } catch {
        if (!controller.signal.aborted) {
          setError(true)
          setRefreshError(true)
        }
      } finally {
        if (!controller.signal.aborted) setIsRefreshing(false)
      }
    }

    setIsRefreshing(true)
    void loadActivity()
    const refreshTimer = window.setInterval(() => {
      setIsRefreshing(true)
      setForceRefresh(false)
      setRefreshKey(value => value + 1)
    }, 5 * 60 * 1000)

    return () => {
      window.clearInterval(refreshTimer)
      controller.abort()
    }
  }, [forceRefresh, refreshKey])

  return (
    <section className="github-section section-space" id="github">
      <div className="page-wrap">
        <div className="section-heading reveal-item">
          <div className="section-label"><span>04</span><i />GITHUB ACTIVITY</div>
          <div className="section-heading-row">
            <h2>The public <em>record.</em></h2>
            <p>A live look at my repositories, the tools behind them, and a year of building in public.</p>
          </div>
        </div>
        {data ? (
          <GitHubDashboardContent data={data} isRefreshing={isRefreshing} onRefresh={refreshActivity} />
        ) : error ? (
          <div className="github-load-state github-depth-card" role="alert">
            <GitBranch aria-hidden="true" />
            <p>GitHub activity is temporarily unavailable.</p>
            <button type="button" onClick={refreshActivity}>Try again</button>
          </div>
        ) : (
          <div className="github-loading-state" aria-busy="true" aria-label="Loading GitHub activity">
            <div /><div /><div /><div />
          </div>
        )}
        {data && refreshError && (
          <p className="github-refresh-error" role="status">Could not refresh right now; showing the last loaded data.</p>
        )}
        {data && (
          <div className="github-profile-footer reveal-item">
            <span><Users aria-hidden="true" /> Public stats from GitHub</span>
            <a href={data.profile.url} target="_blank" rel="noreferrer">Explore all repositories <ArrowUpRight aria-hidden="true" /></a>
          </div>
        )}
      </div>
    </section>
  )
}
