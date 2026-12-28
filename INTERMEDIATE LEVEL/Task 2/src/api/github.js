/**
 * GitHub REST API client.
 *
 *   GET /search/users?q=term&per_page=8    → usernames to look at
 *   GET /users/{login}                     → the profile fields we display
 *
 * The search endpoint returns only a handful of fields (login, avatar, URL), so
 * each result is enriched with a profile request. Those run in parallel and are
 * allowed to fail individually — a rate-limited or missing profile degrades to
 * the search payload instead of breaking the whole result set.
 *
 * Every request accepts an AbortSignal so a newer search can cancel an older
 * one.
 */

const API_ROOT = "https://api.github.com";
export const PER_PAGE = 8;

export class GitHubError extends Error {
  constructor(message, details = {}) {
    super(message);
    this.name = "GitHubError";
    this.status = details.status ?? null;
    this.rateLimited = Boolean(details.rateLimited);
    this.resetAt = details.resetAt ?? null;
    this.kind = details.kind ?? "api";
  }
}

function readResetAt(response) {
  const header = response.headers?.get?.("x-ratelimit-reset");
  const seconds = Number(header);
  if (!Number.isFinite(seconds) || seconds <= 0) return null;
  return new Date(seconds * 1000);
}

async function toError(response) {
  const resetAt = readResetAt(response);
  const remaining = response.headers?.get?.("x-ratelimit-remaining");
  const isLimit =
    (response.status === 403 || response.status === 429) &&
    (remaining === "0" || resetAt !== null);

  if (isLimit) {
    return new GitHubError("GitHub's API rate limit has been reached.", {
      status: response.status,
      rateLimited: true,
      resetAt,
      kind: "rateLimit",
    });
  }

  if (response.status === 422) {
    return new GitHubError("That search term is not valid. Try another word.", {
      status: 422,
    });
  }

  if (response.status === 404) {
    return new GitHubError("GitHub could not find that account.", { status: 404 });
  }

  let detail = "";
  try {
    const body = await response.json();
    detail = typeof body?.message === "string" ? body.message : "";
  } catch {
    /* body was not JSON — fall through to the generic message */
  }

  return new GitHubError(detail || `GitHub responded with ${response.status}.`, {
    status: response.status,
  });
}

async function request(path, signal) {
  let response;

  try {
    response = await fetch(`${API_ROOT}${path}`, {
      headers: { Accept: "application/vnd.github+json" },
      signal,
    });
  } catch (error) {
    if (error?.name === "AbortError") throw error;
    throw new GitHubError(
      "Could not reach GitHub. Check your connection and try again.",
      { kind: "network" }
    );
  }

  if (!response.ok) throw await toError(response);
  return response.json();
}

/** Raw search call: returns the total count and the items array. */
export async function searchUsers(term, signal) {
  const data = await request(
    `/search/users?q=${encodeURIComponent(term)}&per_page=${PER_PAGE}`,
    signal
  );

  return {
    total: Number.isFinite(data?.total_count) ? data.total_count : 0,
    items: Array.isArray(data?.items) ? data.items.slice(0, PER_PAGE) : [],
  };
}

/** One profile request. */
export function fetchProfile(login, signal) {
  return request(`/users/${encodeURIComponent(login)}`, signal);
}

const EMPTY = "—";

function shape(item, profile) {
  return {
    login: item.login,
    avatarUrl: profile?.avatar_url || item.avatar_url || "",
    name: profile?.name || "",
    bio: profile?.bio || "",
    location: profile?.location || "",
    company: profile?.company || "",
    repos: Number.isFinite(profile?.public_repos)
      ? profile.public_repos
      : Number.isFinite(item.public_repos)
        ? item.public_repos
        : null,
    followers: Number.isFinite(profile?.followers) ? profile.followers : null,
    following: Number.isFinite(profile?.following) ? profile.following : null,
    profileUrl: profile?.html_url || item.html_url || `https://github.com/${item.login}`,
    accountType: profile?.type || item.type || "User",
    hasProfile: Boolean(profile),
  };
}

/**
 * Search plus enrich. Throws the original error if the search itself fails;
 * profile failures only soften the individual card.
 */
export async function searchDevelopers(term, signal) {
  const { total, items } = await searchUsers(term, signal);

  if (items.length === 0) return { total, developers: [] };

  const settled = await Promise.allSettled(
    items.map((item) => fetchProfile(item.login, signal))
  );

  if (signal?.aborted) {
    const aborted = new Error("Search aborted");
    aborted.name = "AbortError";
    throw aborted;
  }

  const developers = items.map((item, index) => {
    const result = settled[index];
    const profile = result?.status === "fulfilled" ? result.value : null;
    return shape(item, profile);
  });

  return { total, developers };
}

export const DASH = EMPTY;
