import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

function loadProviderHelpersFromHtml() {
  const htmlPath = path.resolve(process.cwd(), "index.html");
  const html = fs.readFileSync(htmlPath, "utf8");
  const scriptMatches = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)];
  assert.ok(scriptMatches.length > 0, "Expected at least one <script> block in index.html");

  const combinedScript = scriptMatches.map((m) => m[1]).join("\n;\n");
  const sandbox = {
    console,
    URL,
    TextEncoder,
    window: {},
    document: {
      addEventListener: () => {},
      getElementById: () => null,
      querySelectorAll: () => [],
    },
    sessionStorage: {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
    },
    fetch: async () => {
      throw new Error("fetch should not be called in unit test");
    },
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(combinedScript, sandbox, { filename: "index.html" });

  for (const fnName of [
    "validateTurboTv",
    "validateProfileName",
    "validateProfileLogo",
    "canDeleteListing",
    "duplicateMessageFor",
  ]) {
    assert.equal(typeof sandbox[fnName], "function", `Expected ${fnName} to be defined`);
  }
  return sandbox;
}

const { canDeleteListing, duplicateMessageFor } = loadProviderHelpersFromHtml();

test("canDeleteListing for provider allows approved, rejected, and withdrawn (never pending)", () => {
  assert.equal(canDeleteListing("approved", "provider"), true);
  assert.equal(canDeleteListing("rejected", "provider"), true);
  assert.equal(canDeleteListing("withdrawn", "provider"), true);
  assert.equal(canDeleteListing("pending", "provider"), false);
  assert.equal(canDeleteListing("unknown", "provider"), false);
});

test("canDeleteListing for owner allows approved and rejected only", () => {
  assert.equal(canDeleteListing("approved", "owner"), true);
  assert.equal(canDeleteListing("rejected", "owner"), true);
  assert.equal(canDeleteListing("pending", "owner"), false);
  assert.equal(canDeleteListing("withdrawn", "owner"), false);
  assert.equal(canDeleteListing("unknown", "owner"), false);
});

test("duplicateMessageFor returns withdrawn/rejected message for those statuses and generic message otherwise", () => {
  const withdrawnOrRejectedMsg =
    "This channel was withdrawn or rejected. Open it with Edit and save to send it for review again.";
  const genericMsg =
    "You already have a listing for this channel. Open it with Edit to resubmit it for review.";

  assert.equal(duplicateMessageFor("withdrawn"), withdrawnOrRejectedMsg);
  assert.equal(duplicateMessageFor("rejected"), withdrawnOrRejectedMsg);
  assert.equal(duplicateMessageFor("pending"), genericMsg);
  assert.equal(duplicateMessageFor("approved"), genericMsg);
  assert.equal(duplicateMessageFor(""), genericMsg);
  assert.equal(duplicateMessageFor(undefined), genericMsg);
});