import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const errors = [];

function checkExists(relPath) {
  const fullPath = path.join(rootDir, relPath);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Missing required path: ${relPath}`);
    return false;
  }
  return true;
}

function readJson(relPath) {
  const fullPath = path.join(rootDir, relPath);
  try {
    return JSON.parse(fs.readFileSync(fullPath, "utf8"));
  } catch (err) {
    errors.push(`Invalid JSON in ${relPath}: ${err.message}`);
    return null;
  }
}

const requiredRootFiles = [
  "package.json",
  "pnpm-workspace.yaml",
  "tsconfig.base.json",
  "eslint.config.mjs",
  ".prettierrc.json",
  ".prettierignore",
  ".npmrc",
  ".gitignore",
];

for (const file of requiredRootFiles) {
  checkExists(file);
}

const requiredTopDirs = [
  "apps",
  "packages",
  "infrastructure",
  "security",
  "ai-evaluation",
  "tests",
  "reliability",
  "operations",
  "docs",
  "scripts",
];

for (const dir of requiredTopDirs) {
  checkExists(dir);
}

const nodeApps = [
  { dir: "apps/web", name: "@autosre/web" },
  { dir: "apps/control-plane-api", name: "@autosre/control-plane-api" },
  { dir: "apps/workflow-worker", name: "@autosre/workflow-worker" },
  { dir: "apps/customer-agent", name: "@autosre/customer-agent" },
  { dir: "apps/sandbox-controller", name: "@autosre/sandbox-controller" },
  { dir: "apps/demo-app", name: "@autosre/demo-app" },
];

const workspacePackages = [
  { dir: "packages/shared-types", name: "@autosre/shared-types" },
  { dir: "packages/config", name: "@autosre/config" },
  { dir: "packages/logger", name: "@autosre/logger" },
  { dir: "packages/database", name: "@autosre/database" },
  { dir: "packages/temporal-contracts", name: "@autosre/temporal-contracts" },
  { dir: "packages/agent-protocol", name: "@autosre/agent-protocol" },
  { dir: "packages/ui", name: "@autosre/ui" },
];

for (const item of [...nodeApps, ...workspacePackages]) {
  if (!checkExists(item.dir)) continue;

  const pkgPath = `${item.dir}/package.json`;
  if (checkExists(pkgPath)) {
    const pkg = readJson(pkgPath);
    if (pkg && pkg.name !== item.name) {
      errors.push(
        `Unexpected package name in ${pkgPath}: expected "${item.name}", got "${pkg.name}"`,
      );
    }
  }

  const tsconfigPath = `${item.dir}/tsconfig.json`;
  if (checkExists(tsconfigPath)) {
    const tsconfig = readJson(tsconfigPath);
    if (tsconfig && tsconfig.extends !== "../../tsconfig.base.json") {
      errors.push(
        `Unexpected tsconfig extends in ${tsconfigPath}: expected "../../tsconfig.base.json", got "${tsconfig.extends}"`,
      );
    }
  }
}

checkExists("apps/ai-service");
checkExists("apps/ai-service/pyproject.toml");

if (errors.length > 0) {
  console.error("Workspace validation failed:");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `Workspace validation passed (${nodeApps.length} Node apps, 1 Python AI service, ${workspacePackages.length} shared packages).`,
);
