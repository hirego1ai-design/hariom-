import test from "node:test";
import assert from "node:assert/strict";
import { FraudStatus, type UserFraudProfile } from "../types/referral";
import { evaluateReferralRiskEvidence, fraudFactors, mapFraudProfile, validFraudTransitions } from "../lib/referral-fraud-policy";

const profile = (overrides: Partial<UserFraudProfile> = {}): UserFraudProfile => ({
  userId: "unit-user",
  status: FraudStatus.NORMAL,
  riskScore: 0,
  riskFactors: [],
  lastEvaluatedAt: "2026-01-01T00:00:00.000Z",
  history: [],
  ...overrides,
});

test("fraud transition policy retains the existing allowed statuses", () => {
  const transitions = validFraudTransitions();
  for (const status of Object.values(FraudStatus)) {
    assert.deepEqual(new Set(transitions[status]), new Set(Object.values(FraudStatus)));
  }
});

test("risk evaluation preserves existing score thresholds and never lowers a score", () => {
  for (const [trigger, score, target] of [
    ["SELF_REFERRAL_ATTEMPT", 45, FraudStatus.FLAGGED],
    ["NORMALIZED_IDENTITY_COLLISION", 65, FraudStatus.FLAGGED],
    ["ABNORMAL_VELOCITY", 50, FraudStatus.FLAGGED],
    ["PAYOUT_IP_MISMATCH", 35, FraudStatus.NORMAL],
    ["CRITICAL_SUSPICIOUS_PATTERN", 85, FraudStatus.FRAUD_HOLD],
  ] as const) {
    const result = evaluateReferralRiskEvidence(profile(), [trigger]);
    assert.equal(result.riskScore, score);
    assert.equal(result.targetStatus, target);
    assert.equal(result.evidenceChanged, true);
  }
  assert.equal(evaluateReferralRiskEvidence(profile({ riskScore: 85 }), ["PAYOUT_IP_MISMATCH"]).riskScore, 85);
});

test("existing manual review state, sorted factors, and unchanged evidence are preserved", () => {
  const initial = profile({ status: FraudStatus.ADMIN_REVIEW, riskScore: 45, riskFactors: ["Z", "A"] });
  const same = evaluateReferralRiskEvidence(initial, ["A", "Z", "A"]);
  assert.equal(same.targetStatus, FraudStatus.ADMIN_REVIEW);
  assert.deepEqual(same.riskFactors, ["A", "Z"]);
  assert.equal(same.evidenceChanged, false);
  assert.equal(evaluateReferralRiskEvidence(initial, ["C"]).evidenceChanged, true);
  assert.equal(evaluateReferralRiskEvidence(profile(), undefined).evidenceChanged, false);
});

test("fraud evidence DTO mapping handles non-array and non-string factors and timestamps", () => {
  assert.deepEqual(fraudFactors({ invalid: true }), []);
  assert.deepEqual(fraudFactors(["signal", null, 1]), ["signal"]);
  const now = new Date("2026-01-01T00:00:00.000Z");
  const mapped = mapFraudProfile({
    userId: "unit-user", status: FraudStatus.FLAGGED, riskScore: 45,
    riskFactors: ["signal", null], lastEvaluatedAt: now, updatedAt: now,
    history: [{
      id: "unit-audit", userId: "unit-user", previousStatus: FraudStatus.NORMAL,
      newStatus: FraudStatus.FLAGGED, reason: "unit evaluation", actorId: "unit-actor",
      riskScore: 45, riskFactors: ["signal", 1], createdAt: now,
    }],
  });
  assert.deepEqual(mapped.riskFactors, ["signal"]);
  assert.deepEqual(mapped.history[0].riskFactors, ["signal"]);
  assert.equal(mapped.updatedAt, now.toISOString());
  assert.equal(mapped.history[0].createdAt, now.toISOString());
  assert.equal(mapFraudProfile({ userId: "unit-user", status: FraudStatus.NORMAL, riskScore: 0, riskFactors: [], lastEvaluatedAt: now, updatedAt: now }).history.length, 0);
});
