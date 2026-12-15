import assert from "node:assert/strict";
import test from "node:test";
import { documentedEnvKeys, findUndocumentedEnvKeys } from "./check-env-contract.mjs";

test("template parser treats only assignments as documentation and never returns values", () => {
  assert.deepEqual([...documentedEnvKeys("# TEMPLATE_ONLY\nA_VALUE=not-output\nB_VALUE=")], ["A_VALUE", "B_VALUE"]);
});

test("direct access reports only missing names and source paths, deduplicated", () => {
  const result = findUndocumentedEnvKeys([
    { path: "src/a.ts", source: "process.env.KNOWN; process.env.MISSING; process.env['MISSING']; process.env[\"OTHER\"]" },
    { path: "src/b.ts", source: "process.env.MISSING; process.env.NODE_ENV; process.env.VERCEL; process.env.MOCK_DB" },
  ], "KNOWN=\n");
  assert.deepEqual(result, [
    { key: "MISSING", paths: ["src/a.ts", "src/b.ts"] },
    { key: "OTHER", paths: ["src/a.ts"] },
  ]);
});

test("documented and runtime-managed variables do not create false failures", () => {
  assert.deepEqual(findUndocumentedEnvKeys([{ path: "src/runtime.ts", source: "process.env.NODE_ENV; process.env.VERCEL; process.env.MOCK_DB; process.env.KNOWN" }], "KNOWN="), []);
});
