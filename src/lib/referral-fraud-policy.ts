import type { ReferralFraudStatus as DbReferralFraudStatus } from "@prisma/client";
import { FraudStatus, type UserFraudProfile } from "@/types/referral";

/** Pure referral-fraud decisions; persistence and audit transactions remain in referral-db. */
export function fraudFactors(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

export function mapFraudProfile(row: {
  userId: string;
  status: DbReferralFraudStatus;
  riskScore: number;
  riskFactors: unknown;
  lastEvaluatedAt: Date;
  updatedAt: Date;
  history?: Array<{
    id: string;
    userId: string;
    previousStatus: DbReferralFraudStatus;
    newStatus: DbReferralFraudStatus;
    reason: string;
    actorId: string;
    riskScore: number;
    riskFactors: unknown;
    createdAt: Date;
  }>;
}): UserFraudProfile {
  return {
    userId: row.userId,
    status: row.status as FraudStatus,
    riskScore: row.riskScore,
    riskFactors: fraudFactors(row.riskFactors),
    lastEvaluatedAt: row.lastEvaluatedAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
    history: (row.history || []).map((audit) => ({
      id: audit.id,
      userId: audit.userId,
      previousStatus: audit.previousStatus as FraudStatus,
      newStatus: audit.newStatus as FraudStatus,
      reason: audit.reason,
      actorId: audit.actorId,
      riskScore: audit.riskScore,
      riskFactors: fraudFactors(audit.riskFactors),
      createdAt: audit.createdAt.toISOString(),
    })),
  };
}

export function validFraudTransitions(): Record<FraudStatus, FraudStatus[]> {
  return {
    [FraudStatus.NORMAL]: [
      FraudStatus.FLAGGED,
      FraudStatus.FRAUD_HOLD,
      FraudStatus.ADMIN_REVIEW,
      FraudStatus.NORMAL,
    ],
    [FraudStatus.FLAGGED]: [
      FraudStatus.NORMAL,
      FraudStatus.FRAUD_HOLD,
      FraudStatus.ADMIN_REVIEW,
      FraudStatus.FLAGGED,
    ],
    [FraudStatus.FRAUD_HOLD]: [
      FraudStatus.ADMIN_REVIEW,
      FraudStatus.NORMAL,
      FraudStatus.FLAGGED,
      FraudStatus.FRAUD_HOLD,
    ],
    [FraudStatus.ADMIN_REVIEW]: [
      FraudStatus.NORMAL,
      FraudStatus.FRAUD_HOLD,
      FraudStatus.FLAGGED,
      FraudStatus.ADMIN_REVIEW,
    ],
  };
}

export function evaluateReferralRiskEvidence(profile: UserFraudProfile, triggers?: readonly string[]) {
  let riskScore = profile.riskScore;
  const factors = new Set(profile.riskFactors);

  if (triggers) {
    for (const trigger of triggers) {
      factors.add(trigger);
      if (trigger === "SELF_REFERRAL_ATTEMPT") riskScore = Math.max(riskScore, 45);
      if (trigger === "NORMALIZED_IDENTITY_COLLISION") riskScore = Math.max(riskScore, 65);
      if (trigger === "ABNORMAL_VELOCITY") riskScore = Math.max(riskScore, 50);
      if (trigger === "PAYOUT_IP_MISMATCH") riskScore = Math.max(riskScore, 35);
      if (trigger === "CRITICAL_SUSPICIOUS_PATTERN") riskScore = Math.max(riskScore, 85);
    }
  }

  let targetStatus = profile.status;
  if (riskScore >= 75) {
    targetStatus = FraudStatus.FRAUD_HOLD;
  } else if (riskScore >= 40 && profile.status === FraudStatus.NORMAL) {
    targetStatus = FraudStatus.FLAGGED;
  }

  const riskFactors = Array.from(factors).sort();
  const existingFactors = [...profile.riskFactors].sort();
  const evidenceChanged =
    riskScore !== profile.riskScore ||
    riskFactors.length !== existingFactors.length ||
    riskFactors.some((factor, index) => factor !== existingFactors[index]);

  return { riskScore, riskFactors, targetStatus, evidenceChanged };
}
