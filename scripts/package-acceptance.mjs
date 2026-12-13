import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const args = process.argv.slice(2);
const live = args.includes("--live");
const tarballFlag = args.indexOf("--tarball");
if (
  args.some(
    (arg, i) =>
      arg !== "--live" &&
      i !== tarballFlag &&
      !(tarballFlag >= 0 && i === tarballFlag + 1),
  ) ||
  (tarballFlag !== -1 &&
    (!args[tarballFlag + 1] || args[tarballFlag + 1].startsWith("--")))
) {
  throw new Error(
    "Usage: node scripts/package-acceptance.mjs [--tarball package.tgz] [--live]",
  );
}
const retainedTarball =
  tarballFlag === -1 ? undefined : resolve(args[tarballFlag + 1]);
if (live) {
  for (const name of [
    "A13N_SERVICE_URL",
    "A13N_API_KEY",
    "A13N_AGENT",
    "A13N_CLIENT_TOOL_AGENT",
    "A13N_ASYNC_TOOL_AGENT",
  ]) {
    if (!process.env[name])
      throw new Error(`Set ${name} using the #564 disposable Service runner.`);
  }
}
const isolated = mkdtempSync(join(tmpdir(), "a13n-sdk-acceptance-"));
const npm = process.platform === "win32" ? "npm.cmd" : "npm";
try {
  const packed = join(isolated, "packed");
  mkdirSync(packed);
  let tarball = retainedTarball;
  if (!tarball) {
    const [artifact] = JSON.parse(
      execFileSync(npm, ["pack", "--json", "--pack-destination", packed], {
        cwd: root,
        encoding: "utf8",
      }),
    );
    const files = new Set(artifact.files.map(({ path }) => path));
    for (const file of [
      "dist/index.js",
      "dist/index.d.ts",
      "dist/realtime/browser.js",
      "dist/realtime/browser.d.ts",
      "openapi.json",
    ])
      assert.ok(files.has(file), `Missing ${file} in the tarball.`);
    for (const file of files)
      assert.ok(
        !file.startsWith("src/") &&
          !file.startsWith("tests/") &&
          !file.startsWith("contract/"),
      );
    tarball = join(packed, artifact.filename);
    console.log(
      `Packed ${artifact.filename} (${artifact.size} compressed bytes).`,
    );
  }
  writeFileSync(
    join(isolated, "package.json"),
    JSON.stringify({ private: true, type: "module" }),
  );
  execFileSync(
    npm,
    [
      "install",
      "--offline",
      "--ignore-scripts",
      "--no-audit",
      "--no-fund",
      "--no-package-lock",
      tarball,
    ],
    { cwd: isolated, stdio: "inherit" },
  );
  const vendor = join(isolated, "node_modules", "@converge.ai", "a13n");
  const index = readFileSync(join(vendor, "dist", "index.js"), "utf8");
  const schema = readFileSync(join(vendor, "dist", "schema.js"), "utf8");
  const manifest = JSON.parse(
    readFileSync(join(vendor, "package.json"), "utf8"),
  );
  assert.doesNotMatch(index, /node:|realtime\/browser/);
  assert.doesNotMatch(schema, /\bclass\b|\bfunction\b/);
  assert.deepEqual(manifest.dependencies ?? {}, {});
  const types = readFileSync(join(root, "tests", "contract.ts"), "utf8")
    .replace("../src/index.js", "@converge.ai/a13n")
    .replace(
      "../src/realtime/browser.js",
      "@converge.ai/a13n/realtime/browser",
    );
  writeFileSync(join(isolated, "consumer.ts"), types);
  for (const [module, resolution] of [
    ["NodeNext", "NodeNext"],
    ["ESNext", "Bundler"],
  ]) {
    execFileSync(
      process.execPath,
      [
        join(root, "node_modules", "typescript", "lib", "tsc.js"),
        "--noEmit",
        "--strict",
        "--exactOptionalPropertyTypes",
        "--noUncheckedIndexedAccess",
        "--module",
        module,
        "--moduleResolution",
        resolution,
        "--target",
        "ES2023",
        "--lib",
        "ES2023,DOM,DOM.Iterable",
        "consumer.ts",
      ],
      { cwd: isolated, stdio: "inherit" },
    );
  }
  copyFileSync(
    join(root, "scripts", "installed-worker.mjs"),
    join(isolated, "worker.mjs"),
  );
  execFileSync(process.execPath, ["worker.mjs"], {
    cwd: isolated,
    stdio: "inherit",
  });
  copyFileSync(
    join(root, "scripts", "installed-smoke.mjs"),
    join(isolated, "consumer.mjs"),
  );
  const env = {
    ...process.env,
    ...(live && process.env.A13N_CA_BUNDLE
      ? { NODE_EXTRA_CA_CERTS: process.env.A13N_CA_BUNDLE }
      : {}),
  };
  execFileSync(
    process.execPath,
    ["consumer.mjs", ...(live ? ["--live"] : [])],
    { cwd: isolated, env, stdio: "inherit" },
  );
  console.log(
    "Installed Node ESM, strict TypeScript and browser-like Worker checks passed.",
  );
} finally {
  rmSync(isolated, { recursive: true, force: true });
}
