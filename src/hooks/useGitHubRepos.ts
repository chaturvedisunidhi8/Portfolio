import { useEffect, useState } from 'react';
import type { GitHubRepo, GitHubUser } from '../types';

export interface GitHubDataState {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  loading: boolean;
  error: string | null;
}

function statusMessage(status: number): string {
  if (status === 403 || status === 429) {
    return 'GitHub API rate limit reached — try again in a little while.';
  }
  if (status === 404) return 'GitHub profile not found.';
  return `GitHub API error (${status}).`;
}

function get(url: string): Promise<unknown> {
  return fetch(url).then((res) => {
    if (!res.ok) throw new Error(statusMessage(res.status));
    return res.json();
  });
}

/**
 * Fetches public profile + repositories from the GitHub REST API (no keys).
 * Silently reports errors so the UI can fall back gracefully.
 */
export function useGitHubData(username?: string): GitHubDataState {
  const [state, setState] = useState<GitHubDataState>({
    user: null,
    repos: [],
    loading: Boolean(username),
    error: null,
  });

  useEffect(() => {
    if (!username) return;
    let cancelled = false;

    const base = 'https://api.github.com';
    Promise.all([
      get(`${base}/users/${username}`),
      get(`${base}/users/${username}/repos?sort=updated&per_page=10`),
    ])
      .then(([user, repos]) => {
        if (cancelled) return;
        const list: GitHubRepo[] = (Array.isArray(repos) ? repos : []) as GitHubRepo[];
        setState({
          user: user as GitHubUser,
          repos: list.filter((r) => !r.fork).slice(0, 6),
          loading: false,
          error: null,
        });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setState({
          user: null,
          repos: [],
          loading: false,
          error: err instanceof Error ? err.message : 'Unable to reach GitHub right now.',
        });
      });

    return () => {
      cancelled = true;
    };
  }, [username]);

  return state;
}
