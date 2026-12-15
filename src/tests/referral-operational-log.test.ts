import test from "node:test";
import assert from "node:assert/strict";
import { logReferralDatabaseFailure, referralDatabaseFailureEvent } from "../lib/referral-operational-log";

test("structured database logs retain only operational context and a recognized Prisma code", () => {
  const event = referralDatabaseFailureEvent("resolve_referral_code", "corr-unit", {
    code: "P2002", message: "private-value", meta: { query: "private-payload" },
  });
  assert.deepEqual(event, { level: "error", event: "referral.database_failure", operation: "resolve_referral_code", correlationId: "corr-unit", errorCode: "P2002" });
  for (const error of [null, undefined, new Error("private-value"), { code: "private-value" }, "private-value"]) {
    assert.equal(referralDatabaseFailureEvent("resolve_referral_code", "corr-unit", error).errorCode, "UNKNOWN");
    assert.doesNotMatch(JSON.stringify(referralDatabaseFailureEvent("resolve_referral_code", "corr-unit", error)), /private-value/);
  }
});

test("log sink emits JSON without raw error messages or nested metadata", (t) => {
  const sink = t.mock.method(console, "error", () => {});
  logReferralDatabaseFailure("persist_attribution", "corr-unit", { code: "P1001", message: "private-value", meta: { data: "private-value" } });
  assert.equal(sink.mock.callCount(), 1);
  const output = sink.mock.calls[0].arguments[0];
  assert.equal(JSON.parse(output).errorCode, "P1001");
  assert.doesNotMatch(output, /private-value/);
});
