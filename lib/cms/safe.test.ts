import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { withCMS } from "./safe";

describe("keep last good page", () => {
  it("withCMS rethrows the connection() bailout instead of returning the fallback outside a request", async () => {
    await assert.rejects(
      () =>
        withCMS(async () => {
          throw new Error("database unreachable");
        }, "fallback"),
      (error: unknown) => {
        assert.notEqual(error instanceof Error ? error.message : error, "fallback");
        return true;
      },
    );
  });

  it("cached CMS reads throw and the fallback helper calls connection()", () => {
    const safe = readFileSync(new URL("./safe.ts", import.meta.url), "utf8");
    const query = readFileSync(new URL("./query.ts", import.meta.url), "utf8");
    const reviews = readFileSync(new URL("../google-reviews.ts", import.meta.url), "utf8");
    const posts = readFileSync(new URL("../ranked/posts.ts", import.meta.url), "utf8");

    assert.match(safe, /await connection\(\)/);
    assert.match(safe, /phase-production-build/);
    assert.match(query, /return getCachedRoutedContent\(path\)/);
    assert.match(query, /return getCachedPublishedPagesForSitemap\(\)/);
    assert.doesNotMatch(query, /withCMS\(\(\) => getCachedRoutedContent/);
    assert.match(reviews, /throw new Error/);
    assert.match(reviews, /AbortSignal\.timeout/);
    assert.match(reviews, /await connection\(\)/);
    assert.doesNotMatch(posts, /failed to load content calendar/);
    assert.match(posts, /article HTML missing/);
  });
});
