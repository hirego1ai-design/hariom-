// Static production-source environment contract; never load or print real values.
import { readFileSync, readdirSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const runtimeManaged = new Set(["NODE_ENV", "VERCEL"]);
const explicitlyForbidden = new Set(["MOCK_DB"]); // Runtime rejects true in src/lib/prisma.ts.

export function documentedEnvKeys(template) {
  return new Set([...template.matchAll(/^\s*([A-Z][A-Z0-9_]*)=/gm)].map((match) => match[1]));
}

export function findUndocumentedEnvKeys(files, template) {
  const documented = documentedEnvKeys(template);
  const missing = new Map();
  for (const { path, source } of files) {
    // Direct literal access only; computed names require separate review.
    for (const match of source.matchAll(/\bprocess\.env(?:\.([A-Z][A-Z0-9_]+)|\[['"]([A-Z][A-Z0-9_]+)['"]\])/g)) {
      const key = match[1] ?? match[2];
      if (documented.has(key) || runtimeManaged.has(key) || explicitlyForbidden.has(key)) continue;
      if (!missing.has(key)) missing.set(key, new Set());
      missing.get(key).add(path);
    }
  }
  return [...missing].sort(([a], [b]) => a.localeCompare(b)).map(([key, paths]) => ({
    key, paths: [...paths].sort(),
  }));
}

function productionSourceFiles(root, dir = join(root, "src")) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "tests" || entry.name === "__tests__"
      ? [] : productionSourceFiles(root, path);
    if (!entry.isFile() || !/\.(?:tsx?|m?js|cjs)$/.test(entry.name) || /\.(?:test|spec)\./.test(entry.name)) return [];
    return [{ path: relative(root, path), source: readFileSync(path, "utf8") }];
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const root = process.cwd();
  const files = productionSourceFiles(root);
  const missing = findUndocumentedEnvKeys(files, readFileSync(join(root, ".env.example"), "utf8"));
  if (missing.length) {
    for (const { key, paths } of missing) console.error(`Undocumented env key: ${key} (${paths.join(", ")})`);
    process.exitCode = 1;
  } else {
    console.log(`Environment contract passed: ${files.length} production source files checked; direct env references documented or explicitly runtime-managed/forbidden.`);
  }
}
