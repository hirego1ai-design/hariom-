/** Structured operational logs deliberately exclude raw database errors, query text,
 * identities, credentials, payout details, and other user-supplied values.
 * Database-backed security audit events remain authoritative in referral-db.
 */
export type ReferralDatabaseOperation =
  | "resolve_referral_code"
  | "check_self_referral"
  | "persist_attribution"
  | "read_user_attribution"
  | "read_company_attribution"
  | "resolve_company_relationship"
  | "count_rewarded_transactions"
  | "check_reward_idempotency"
  | "persist_limit_reached_reward"
  | "create_reward_and_ledger"
  | "load_referral_stats"
  | "persist_payout_and_ledger"
  | "load_admin_payout_queue"
  | "approve_payout"
  | "settle_payout"
  | "reject_payout"
  | "reconcile_warranty_locks";

export function referralDatabaseFailureEvent(operation: ReferralDatabaseOperation, correlationId: string, error: unknown) {
  const code = typeof error === "object" && error !== null && "code" in error
    ? error.code
    : undefined;
  return {
    level: "error",
    event: "referral.database_failure",
    operation,
    correlationId,
    errorCode: typeof code === "string" && /^P\d{4}$/.test(code) ? code : "UNKNOWN",
  } as const;
}

export function logReferralDatabaseFailure(operation: ReferralDatabaseOperation, correlationId: string, error: unknown): void {
  console.error(JSON.stringify(referralDatabaseFailureEvent(operation, correlationId, error)));
}
