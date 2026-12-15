# Secret response and full-history verification

Do not share raw Gitleaks output, credentials, private repository tokens, or
unredacted commit patches in assessment forms or issue comments.

1. Revoke any third-party repository token that is no longer required.
2. In an authorized **complete** clone, retrieve relevant branches/tags, then verify that
   the checkout is not shallow: `git rev-parse --is-shallow-repository` must return `false`.
3. Install the official Gitleaks CLI (see its official release documentation).
   Run both the current tree and reachable-history scans with redaction:
   ```bash
   gitleaks dir --config .gitleaks.toml --redact=100 .
   gitleaks git --config .gitleaks.toml --redact=100 --log-opts="--all --full-history" .
   ```
   Do not use a real secret in a test fixture. Review only redacted repository paths,
   rule IDs and commit identifiers; verify whether any hit is a real credential.
4. For a confirmed real credential, revoke or rotate it with its provider first.
   Carefully coordinate production secret management changes and verify production.
5. If a historical credential must be purged, coordinate with collaborators,
   back up securely, and use the official GitHub history-removal procedure.
   Rewriting history changes commit IDs and can disrupt deployments, signatures,
   open PRs and existing clones. Do not force-push without a reviewed plan.
6. Re-run both scans after remediation, and enable required green CI/security checks
   before merging; a successful preview build is not a secret-scan result.

Reference: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository

No score or sales eligibility is guaranteed by these steps. The assessment vendor
must verify its own findings and value band.
