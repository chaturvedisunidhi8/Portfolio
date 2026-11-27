import { AlertCircle, GitFork, Github, Star } from 'lucide-react';
import { GITHUB_USERNAME, links } from '../data/profile';
import { selectedRepositories } from '../data/projects';
import { useGitHubData } from '../hooks/useGitHubRepos';

const LANGUAGE_COLORS: Record<string, string> = {
  Python: '#3572A5',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Jupyter: '#DA5B0B',
};

function PlaceholderList() {
  return (
    <ul className="border-t border-line">
      {selectedRepositories.map((repo) => (
        <li
          key={repo.title}
          className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-3.5"
        >
          <span className="text-[0.95rem] text-ink-900">{repo.title}</span>
          <span className="text-sm text-ink-500">{repo.description}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Open-source block — compact hairline list of live repositories.
 * Rendered inside the Projects section rather than standing on its own.
 */
export default function OpenSource() {
  const username = GITHUB_USERNAME;
  const { user, repos, loading, error } = useGitHubData(username);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="eyebrow">Open source</p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {user && !loading && !error ? (
            <>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-400">
                <span className="text-ink-900">{user.public_repos}</span> repos
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-400">
                <span className="text-ink-900">{user.followers}</span> followers
              </span>
            </>
          ) : null}

          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-w-0 items-center gap-2 break-all text-sm font-medium text-ink-700 transition-colors hover:text-pine-600 coarse:min-h-11"
          >
            <Github size={15} aria-hidden="true" />
            github.com/{username}
          </a>
        </div>
      </div>

      {loading ? (
        <ul aria-busy="true" aria-live="polite" className="mt-5 border-t border-line">
          <li className="sr-only">Loading repositories from GitHub…</li>
          {[0, 1, 2].map((i) => (
            <li key={i} className="border-b border-line py-4">
              <div className="h-3.5 w-1/3 animate-pulse rounded bg-paper-200" />
            </li>
          ))}
        </ul>
      ) : null}

      {error ? (
        <p
          role="status"
          className="mt-5 flex items-start gap-2.5 rounded-lg border border-line bg-paper-0 px-4 py-3 text-sm text-ink-500"
        >
          <AlertCircle size={16} className="mt-0.5 shrink-0 text-ink-400" aria-hidden="true" />
          {error} Repositories are linked above.
        </p>
      ) : null}

      {!loading && !error && repos.length > 0 ? (
        <ul className="mt-5 border-t border-line">
          {repos.map((repo) => {
            const color = LANGUAGE_COLORS[repo.language ?? ''] ?? '#8a8577';
            return (
              <li key={repo.id} className="border-b border-line">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5 py-3.5 transition-colors"
                >
                  <span className="min-w-0 text-[0.95rem] font-medium text-ink-900 transition-colors [overflow-wrap:anywhere] group-hover:text-pine-600">
                    {repo.name}
                  </span>

                  <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-400">
                    {repo.language ? (
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: color }}
                        />
                        {repo.language}
                      </span>
                    ) : null}
                    <span className="inline-flex items-center gap-1.5">
                      <Star size={12} aria-hidden="true" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <GitFork size={12} aria-hidden="true" />
                      {repo.forks_count}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      ) : null}

      {!username || (!loading && !error && repos.length === 0) ? <PlaceholderList /> : null}
    </div>
  );
}
