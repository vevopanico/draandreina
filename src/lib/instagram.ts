import { createServerFn } from "@tanstack/react-start";

export type InstagramPost = {
  id: string;
  caption?: string;
  mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  mediaUrl: string;
  permalink: string;
  timestamp?: string;
};

export type InstagramFeedResult = {
  status: "live" | "unconfigured" | "error";
  posts: InstagramPost[];
};

const CACHE_TTL_MS = 15 * 60 * 1000;
let cachedFeed: { data: InstagramFeedResult; expiresAt: number } | null = null;

type GraphMediaItem = {
  id?: string;
  caption?: string;
  media_type?: string;
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
  timestamp?: string;
};

/**
 * Fetches recent posts from the official Instagram Graph API on the server.
 * Requires the server-only INSTAGRAM_ACCESS_TOKEN environment variable.
 */
export const getInstagramFeed = createServerFn({ method: "GET" }).handler(
  async (): Promise<InstagramFeedResult> => {
    const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
    if (!token) {
      return { status: "unconfigured", posts: [] };
    }

    const now = Date.now();
    if (cachedFeed && cachedFeed.expiresAt > now) {
      return cachedFeed.data;
    }

    try {
      const endpoint = new URL("https://graph.instagram.com/me/media");
      endpoint.searchParams.set(
        "fields",
        "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp",
      );
      endpoint.searchParams.set("limit", "8");
      endpoint.searchParams.set("access_token", token);

      const response = await fetch(endpoint.toString(), {
        signal: AbortSignal.timeout(5000),
      });

      if (!response.ok) {
        return { status: "error", posts: [] };
      }

      const payload = (await response.json()) as { data?: GraphMediaItem[] };
      const posts: InstagramPost[] = (payload.data ?? [])
        .map((item): InstagramPost | null => {
          const mediaType =
            item.media_type === "VIDEO" || item.media_type === "CAROUSEL_ALBUM"
              ? item.media_type
              : "IMAGE";
          const displayUrl =
            mediaType === "VIDEO"
              ? (item.thumbnail_url ?? item.media_url)
              : (item.media_url ?? item.thumbnail_url);

          if (!item.id || !displayUrl || !item.permalink) return null;

          return {
            id: item.id,
            caption: item.caption,
            mediaType,
            mediaUrl: displayUrl,
            permalink: item.permalink,
            timestamp: item.timestamp,
          };
        })
        .filter((item): item is InstagramPost => item !== null)
        .slice(0, 8);

      const result: InstagramFeedResult = { status: "live", posts };
      cachedFeed = { data: result, expiresAt: now + CACHE_TTL_MS };
      return result;
    } catch {
      return { status: "error", posts: [] };
    }
  },
);
