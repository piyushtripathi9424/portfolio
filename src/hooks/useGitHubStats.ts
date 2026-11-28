import { useEffect, useState } from 'react';
import snapshotRaw from '../data/github.json';
import type { GitHubPullRequestItem, GitHubSnapshot } from '../types/portfolio';

const CACHE_KEY = 'tfk_github_covenant_v3';
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;

interface CachedEntry {
  cachedAt: number;
  username: string;
  data: GitHubSnapshot;
}

export type GitHubStatsStatus = 'loading' | 'ready' | 'empty' | 'error';

export interface GitHubStatsState {
  status: GitHubStatsStatus;
  data: GitHubSnapshot;
  source: 'snapshot' | 'cache' | 'live';
  warning: string | null;
}

function readSnapshot(): GitHubSnapshot {
  const raw = snapshotRaw as GitHubSnapshot;
  return {
    username: raw.username ?? '',
    asOf: raw.asOf ?? '',
    mergedCount: raw.mergedCount ?? null,
    reviewedCount: raw.reviewedCount ?? null,
    recentMergedPRs: Array.isArray(raw.recentMergedPRs) ? raw.recentMergedPRs : [],
  };
}

function readCache(username: string): GitHubSnapshot | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CachedEntry;
    if (parsed.username !== username) return null;
    if (Date.now() - parsed.cachedAt > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(username: string, data: GitHubSnapshot): void {
  try {
    const entry: CachedEntry = {
      cachedAt: Date.now(),
      username,
      data,
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch {
    // Ignore storage quota or privacy mode errors.
  }
}

function extractRepoName(repositoryUrl: string | undefined): string {
  const parts = String(repositoryUrl ?? '').split('/');
  if (parts.length >= 2) {
    return `${parts[parts.length - 2]}/${parts[parts.length - 1]}`;
  }
  return 'unknown/repo';
}

export function useGitHubStats(username: string | null, shouldRefresh = true): GitHubStatsState {
  const snapshot = readSnapshot();
  const normalizedUser = (username ?? '').trim();

  const [state, setState] = useState<GitHubStatsState>(() => {
    if (!normalizedUser) {
      return {
        status: 'empty',
        data: {
          username: '',
          asOf: snapshot.asOf,
          mergedCount: null,
          reviewedCount: null,
          recentMergedPRs: [],
        },
        source: 'snapshot',
        warning: null,
      };
    }

    const cached = typeof window !== 'undefined' ? readCache(normalizedUser) : null;
    if (cached) {
      return {
        status: 'ready',
        data: cached,
        source: 'cache',
        warning: null,
      };
    }

    return {
      status: snapshot.mergedCount !== null ? 'ready' : 'loading',
      data: snapshot,
      source: 'snapshot',
      warning: null,
    };
  });

  useEffect(() => {
    if (!normalizedUser) {
      setState({
        status: 'empty',
        data: {
          username: '',
          asOf: snapshot.asOf,
          mergedCount: null,
          reviewedCount: null,
          recentMergedPRs: [],
        },
        source: 'snapshot',
        warning: null,
      });
      return;
    }

    const cached = readCache(normalizedUser);
    if (cached) {
      setState({
        status: 'ready',
        data: cached,
        source: 'cache',
        warning: null,
      });
      return;
    }

    if (!shouldRefresh) return;

    const controller = new AbortController();

    async function refreshLive() {
      setState((prev) => ({
        ...prev,
        status: prev.data.mergedCount !== null ? 'ready' : 'loading',
      }));

      const mergedQuery = encodeURIComponent(
        `type:pr is:merged author:${normalizedUser} org:meshery org:layer5io org:meshery-extensions org:blowhorn-ai`,
      );
      const reviewedQuery = encodeURIComponent(
        `type:pr reviewed-by:${normalizedUser} -author:${normalizedUser}`,
      );

      try {
        const headers = { Accept: 'application/vnd.github+json' };
        const [mergedRes, reviewedRes] = await Promise.all([
          fetch(
            `https://api.github.com/search/issues?q=${mergedQuery}&sort=updated&order=desc&per_page=100`,
            { headers, signal: controller.signal },
          ),
          fetch(
            `https://api.github.com/search/issues?q=${reviewedQuery}&sort=updated&order=desc&per_page=10`,
            { headers, signal: controller.signal },
          ),
        ]);

        if (!mergedRes.ok || !reviewedRes.ok) {
          throw new Error(`GitHub API responded with ${mergedRes.status}/${reviewedRes.status}`);
        }

        const mergedJson = (await mergedRes.json()) as {
          total_count?: number;
          items?: Array<{
            number: number;
            title: string;
            html_url: string;
            repository_url?: string;
            closed_at?: string;
            updated_at?: string;
          }>;
        };
        const reviewedJson = (await reviewedRes.json()) as { total_count?: number };

        const items = Array.isArray(mergedJson.items) ? mergedJson.items : [];
        const recentMergedPRs: GitHubPullRequestItem[] = items
          .map((item) => ({
            number: item.number,
            title: item.title,
            url: item.html_url,
            repo: extractRepoName(item.repository_url),
            mergedAt: (item.closed_at ?? item.updated_at ?? '').slice(0, 10),
          }))
          .sort((a, b) => b.mergedAt.localeCompare(a.mergedAt));

        const liveData: GitHubSnapshot = {
          username: normalizedUser,
          asOf: new Date().toISOString().slice(0, 10),
          mergedCount:
            typeof mergedJson.total_count === 'number' ? mergedJson.total_count : items.length,
          reviewedCount:
            typeof reviewedJson.total_count === 'number' ? reviewedJson.total_count : 0,
          recentMergedPRs,
        };

        writeCache(normalizedUser, liveData);
        setState({
          status: 'ready',
          data: liveData,
          source: 'live',
          warning: null,
        });
      } catch (error) {
        if (controller.signal.aborted) return;
        const hasSnapshot = snapshot.mergedCount !== null;
        setState({
          status: hasSnapshot ? 'ready' : 'error',
          data: snapshot,
          source: 'snapshot',
          warning:
            error instanceof Error
              ? 'Live GitHub search unavailable or rate-limited; displaying verified snapshot.'
              : 'Displaying verified local GitHub snapshot.',
        });
      }
    }

    void refreshLive();

    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalizedUser, shouldRefresh]);

  return state;
}
