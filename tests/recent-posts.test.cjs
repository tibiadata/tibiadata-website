const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

test("home page lists the five newest published local blog posts", () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "tibiadata-blog-test-"));
  const content = path.join(temp, "content");
  const output = path.join(temp, "public");
  const blog = path.join(content, "blog");
  fs.mkdirSync(blog, { recursive: true });
  fs.copyFileSync("content/_index.md", path.join(content, "_index.md"));
  fs.copyFileSync("content/blog/_index.md", path.join(blog, "_index.md"));

  function build() {
    execFileSync("hugo", ["--contentDir", content, "--destination", output], { stdio: "pipe" });
    const html = fs.readFileSync(path.join(output, "index.html"), "utf8");
    return html.match(/<section class="pt-4" aria-labelledby="blog-heading">[\s\S]*?<\/section>/)[0];
  }

  try {
    const empty = build();
    assert.match(empty, /Blog posts will appear here when published on this site/);
    assert.match(empty, /href="\/blog\/"/);

    for (let day = 1; day <= 7; day++) {
      fs.writeFileSync(path.join(blog, `post-${day}.md`),
        `---\ntitle: Post ${day}\ndate: 2020-01-0${day}\n---\n\nPost body.\n`);
    }
    fs.writeFileSync(path.join(blog, "draft.md"), "---\ntitle: Draft post\ndate: 2021-01-01\ndraft: true\n---\n");
    fs.writeFileSync(path.join(blog, "future.md"), "---\ntitle: Future post\ndate: 2999-01-01\n---\n");
    const section = build();
    const matches = [...section.matchAll(/<a href="([^"]+)">(Post \d)<\/a>/g)];
    assert.deepEqual(matches.map((match) => [match[1], match[2]]), [
      ["/blog/post-7/", "Post 7"],
      ["/blog/post-6/", "Post 6"],
      ["/blog/post-5/", "Post 5"],
      ["/blog/post-4/", "Post 4"],
      ["/blog/post-3/", "Post 3"],
    ]);
    assert.doesNotMatch(section, /Draft post|Future post|Blog posts will appear/);
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});
