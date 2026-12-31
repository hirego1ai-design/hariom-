import assert from "node:assert/strict";
import test from "node:test";
import { resolveInterviewIceServers } from "../lib/interview/iceServers";

const ENV_KEYS = [
  "NODE_ENV",
  "CLOUDFLARE_TURN_KEY_ID",
  "CLOUDFLARE_TURN_API_TOKEN",
  "CLOUDFLARE_TURN_TTL_SECONDS",
  "TURN_URL",
  "TURN_USERNAME",
  "TURN_CREDENTIAL",
] as const;

function withEnv(overrides: Record<string, string | undefined>, fn: () => Promise<void>) {
  return async () => {
    const previous = new Map<string, string | undefined>();
    for (const key of ENV_KEYS) {
      previous.set(key, process.env[key]);
      delete process.env[key];
    }
    for (const [key, value] of Object.entries(overrides)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
    try {
      await fn();
    } finally {
      for (const key of ENV_KEYS) {
        const value = previous.get(key);
        if (value === undefined) delete process.env[key];
        else process.env[key] = value;
      }
    }
  };
}

test(
  "uses Cloudflare Realtime TURN dynamic credentials when configured",
  withEnv(
    {
      NODE_ENV: "production",
      CLOUDFLARE_TURN_KEY_ID: "cf-key-123",
      CLOUDFLARE_TURN_API_TOKEN: "k1_secret_token_value",
      CLOUDFLARE_TURN_TTL_SECONDS: "3600",
    },
    async () => {
      let capturedUrl = "";
      let capturedAuth = "";
      let capturedBody: { ttl?: number; customIdentifier?: string } = {};

      const mockFetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
        capturedUrl = String(input);
        capturedAuth = String((init?.headers as Record<string, string>)?.Authorization || "");
        capturedBody = JSON.parse(String(init?.body || "{}"));
        return new Response(
          JSON.stringify({
            iceServers: [
              { urls: ["stun:stun.cloudflare.com:3478"] },
              {
                urls: ["turns:turn.cloudflare.com:443?transport=tcp"],
                username: "ephemeral-user",
                credential: "ephemeral-pass",
              },
            ],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }) as typeof fetch;

      const servers = await resolveInterviewIceServers("user-pii-should-be-hashed", mockFetch);
      assert.equal(
        capturedUrl,
        "https://rtc.live.cloudflare.com/v1/turn/keys/cf-key-123/credentials/generate-ice-servers",
      );
      assert.equal(capturedAuth, "Bearer k1_secret_token_value");
      assert.equal(capturedBody.ttl, 3600);
      assert.match(String(capturedBody.customIdentifier), /^interview-[a-f0-9]{32}$/);
      assert.equal(servers.length, 2);
      assert.equal(servers[1].username, "ephemeral-user");
    },
  ),
);

test(
  "falls back to static TURN when Cloudflare API fails and static creds exist",
  withEnv(
    {
      NODE_ENV: "production",
      CLOUDFLARE_TURN_KEY_ID: "cf-key-123",
      CLOUDFLARE_TURN_API_TOKEN: "k1_secret_token_value",
      TURN_URL: "turns:fallback.example.com:443",
      TURN_USERNAME: "static-user",
      TURN_CREDENTIAL: "static-pass",
    },
    async () => {
      const failingFetch = (async () => new Response("error", { status: 502 })) as typeof fetch;
      const servers = await resolveInterviewIceServers("room-1", failingFetch);
      assert.equal(servers.length, 2);
      assert.equal(servers[1].urls, "turns:fallback.example.com:443");
      assert.equal(servers[1].username, "static-user");
    },
  ),
);

test(
  "fails closed in production when neither Cloudflare nor static TURN is configured",
  withEnv({ NODE_ENV: "production" }, async () => {
    await assert.rejects(() => resolveInterviewIceServers("room-1"), /TURN_URL/);
  }),
);

test(
  "fails closed in production when Cloudflare fails and no static TURN fallback exists",
  withEnv(
    {
      NODE_ENV: "production",
      CLOUDFLARE_TURN_KEY_ID: "cf-key-123",
      CLOUDFLARE_TURN_API_TOKEN: "k1_secret_token_value",
    },
    async () => {
      const failingFetch = (async () => new Response("error", { status: 503 })) as typeof fetch;
      await assert.rejects(() => resolveInterviewIceServers("room-1", failingFetch), /HTTP 503/);
    },
  ),
);

test(
  "returns Google STUN fallback in development when TURN is unset",
  withEnv({ NODE_ENV: "development" }, async () => {
    const servers = await resolveInterviewIceServers("room-1");
    assert.deepEqual(servers, [{ urls: "stun:stun.l.google.com:19302" }]);
  }),
);
