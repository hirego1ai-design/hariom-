import crypto from "node:crypto";
import { getOptionalEnv, requireProductionEnv } from "@/lib/env";

export type IceServerEntry = {
  urls: string | string[];
  username?: string;
  credential?: string;
};

const CLOUDFLARE_TURN_API_BASE = "https://rtc.live.cloudflare.com/v1/turn/keys";
const DEFAULT_TTL_SECONDS = 14_400; // 4 hours — sufficient for live interviews, short-lived for security
const MIN_TTL_SECONDS = 300;
const MAX_TTL_SECONDS = 86_400;
const REQUEST_TIMEOUT_MS = 8_000;
const GOOGLE_STUN_SERVER: IceServerEntry = { urls: "stun:stun.l.google.com:19302" };

function parseTtlSeconds(raw: string | undefined): number {
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return DEFAULT_TTL_SECONDS;
  return Math.max(MIN_TTL_SECONDS, Math.min(MAX_TTL_SECONDS, Math.floor(parsed)));
}

function buildOpaqueIdentifier(scopeId?: string): string | undefined {
  if (!scopeId) return undefined;
  const digest = crypto.createHash("sha256").update(`hirego-turn:${scopeId}`).digest("hex").slice(0, 32);
  return `interview-${digest}`;
}

function hasTurnRelayUrl(server: IceServerEntry): boolean {
  const urls = Array.isArray(server.urls) ? server.urls : [server.urls];
  return urls.some((url) => typeof url === "string" && (url.startsWith("turn:") || url.startsWith("turns:")));
}

function getStaticTurnIceServers(): IceServerEntry[] | null {
  const turnUrl = getOptionalEnv("TURN_URL");
  const username = getOptionalEnv("TURN_USERNAME");
  const credential = getOptionalEnv("TURN_CREDENTIAL");
  if (!turnUrl || !username || !credential) return null;
  return [GOOGLE_STUN_SERVER, { urls: turnUrl, username, credential }];
}

function isValidIceServerEntry(value: unknown): value is IceServerEntry {
  if (!value || typeof value !== "object") return false;
  const entry = value as Record<string, unknown>;
  const urlsValid =
    (typeof entry.urls === "string" && entry.urls.length > 0) ||
    (Array.isArray(entry.urls) && entry.urls.length > 0 && entry.urls.every((u) => typeof u === "string" && u.length > 0));
  if (!urlsValid) return false;
  if (entry.username !== undefined && typeof entry.username !== "string") return false;
  if (entry.credential !== undefined && typeof entry.credential !== "string") return false;
  return true;
}

async function fetchCloudflareTurnIceServers(
  keyId: string,
  apiToken: string,
  scopeId?: string,
  fetchImpl: typeof fetch = fetch,
): Promise<IceServerEntry[]> {
  const endpoint = `${CLOUDFLARE_TURN_API_BASE}/${encodeURIComponent(keyId)}/credentials/generate-ice-servers`;
  const ttl = parseTtlSeconds(getOptionalEnv("CLOUDFLARE_TURN_TTL_SECONDS"));
  const customIdentifier = buildOpaqueIdentifier(scopeId);

  const response = await fetchImpl(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ttl,
      ...(customIdentifier ? { customIdentifier } : {}),
    }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Cloudflare TURN credential request failed with HTTP ${response.status}.`);
  }

  const payload = (await response.json()) as { iceServers?: unknown };
  const rawList = Array.isArray(payload?.iceServers) ? payload.iceServers : [];
  const iceServers = rawList.filter(isValidIceServerEntry);
  if (!iceServers.some((server) => hasTurnRelayUrl(server) && Boolean(server.username) && Boolean(server.credential))) {
    throw new Error("Cloudflare TURN response did not include valid TURN relay credentials.");
  }

  return iceServers;
}

/**
 * Resolves ICE servers for WebRTC interview rooms.
 *
 * Priority:
 * 1. Cloudflare Realtime TURN dynamic short-lived credentials (1 TB/month free tier)
 *    when CLOUDFLARE_TURN_KEY_ID and CLOUDFLARE_TURN_API_TOKEN are configured.
 * 2. Static TURN_URL / TURN_USERNAME / TURN_CREDENTIAL fallback.
 * 3. In production, fails closed if neither provider produces TURN credentials.
 * 4. In development/test, falls back to Google STUN.
 */
export async function resolveInterviewIceServers(
  scopeId?: string,
  fetchImpl: typeof fetch = fetch,
): Promise<IceServerEntry[]> {
  const cfKeyId = getOptionalEnv("CLOUDFLARE_TURN_KEY_ID");
  const cfApiToken = getOptionalEnv("CLOUDFLARE_TURN_API_TOKEN");
  const staticServers = getStaticTurnIceServers();

  if (cfKeyId && cfApiToken) {
    try {
      return await fetchCloudflareTurnIceServers(cfKeyId, cfApiToken, scopeId, fetchImpl);
    } catch (error) {
      if (staticServers) {
        return staticServers;
      }
      if (process.env.NODE_ENV === "production") {
        throw error;
      }
      return [GOOGLE_STUN_SERVER];
    }
  }

  if (staticServers) {
    return staticServers;
  }

  if (process.env.NODE_ENV === "production") {
    requireProductionEnv("TURN_URL");
    requireProductionEnv("TURN_USERNAME");
    requireProductionEnv("TURN_CREDENTIAL");
  }

  return [GOOGLE_STUN_SERVER];
}
