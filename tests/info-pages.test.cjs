const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

function sidebar(html) {
  const match = html.match(/<aside\b[\s\S]*?<\/aside>/);
  assert.ok(match, "expected a sidebar");
  return match[0];
}

function assertCommonSidebarLinks(html) {
  const aside = sidebar(html);
  const headings = [...aside.matchAll(/<h3 class="h4">([^<]+)<\/h3>/g)].map((match) => match[1]);
  assert.deepEqual(headings.slice(0, 2), ["Official fansite", "Open source"]);
  assert.equal(headings.filter((heading) => heading === "Official fansite").length, 1);
  assert.equal(headings.filter((heading) => heading === "Open source").length, 1);
  assert.match(aside, /href="\/about\/"/);
  assert.match(aside, /href="https:\/\/github\.com\/tibiadata"/);
  const paragraphs = [...aside.matchAll(/<p\b[^>]*>[\s\S]*?<\/p>/g)].map((match) => match[0]);
  assert.equal(paragraphs.length, headings.length * 2);
  for (let i = 0; i < paragraphs.length; i += 2) {
    assert.match(paragraphs[i], /^<p class="mb-4">/);
    assert.match(paragraphs[i + 1], /^<p class="mb-0"><a href=/);
  }
}

test("info pages render their own sidebar without losing their content", () => {
  const output = fs.mkdtempSync(path.join(os.tmpdir(), "tibiadata-info-test-"));
  try {
    execFileSync("hugo", ["--destination", output], { stdio: "pipe" });
    const read = (page) => fs.readFileSync(path.join(output, page, "index.html"), "utf8");
    const about = read("about");
    const contact = read("contact");
    const faq = read("faq");
    for (const page of ["", "about", "contact", "faq"]) assertCommonSidebarLinks(read(page));
    for (const page of ["", "about", "contact", "faq", "blog", "terms", "privacy-policy"]) {
      const html = read(page);
      assert.doesNotMatch(html, /\/js\/color-mode\.js/);
      assert.doesNotMatch(html, /id="site-theme-control"/);
      assert.match(html, /href="\/css\/site\.min\.[a-f0-9]+\.css"/);
    }
    assert.match(read(""), /<a class="btn btn-solid theme-primary" href="https:\/\/docs\.tibiadata\.com\/">Explore the API documentation<\/a>/);
    assert.match(read(""), /href="\/" aria-current="page">Home<\/a>/);
    assert.match(about, /href="\/about\/" aria-current="page">About<\/a>/);
    assert.doesNotMatch(about, /href="\/" aria-current="page">Home<\/a>/);

    assert.match(sidebar(about), /https:\/\/assets\.tibiadata\.com\//);
    assert.match(about, /Helm chart released/);
    assert.ok(about.indexOf('class="site-social-follow"') > about.indexOf("</aside>"));
    assert.match(about, /class="site-social-follow-links"/);
    assert.match(sidebar(contact), /href="\/faq\/"/);
    assert.match(contact, /tibiadata-api-go\/issues\/new/);
    assert.match(sidebar(faq), /href="\/contact\/"/);
    assert.match(faq, /id="rate-limit"/);
    assert.match(faq, /TIBIA_FANSITEAPI_TOKEN/);
    assert.match(faq, /\/v5\/worlds/);
  } finally {
    fs.rmSync(output, { recursive: true, force: true });
  }
});

test("blog pages and ordinary pages share contextual sidebars", () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "tibiadata-sidebar-test-"));
  const content = path.join(temp, "content");
  const output = path.join(temp, "public");
  try {
    fs.cpSync("content", content, { recursive: true });
    fs.writeFileSync(path.join(content, "blog", "preview-post.md"),
      "---\ntitle: Preview post\ndate: 2020-01-02\ntags: [example]\n---\n\nExample post content.\n");
    execFileSync("hugo", ["--contentDir", content, "--destination", output], { stdio: "pipe" });
    const read = (page) => fs.readFileSync(path.join(output, page, "index.html"), "utf8");
    const blog = read("blog");
    const post = read("blog/preview-post");
    for (const page of ["blog", "blog/preview-post", "terms", "privacy-policy", "tags"]) {
      assertCommonSidebarLinks(read(page));
    }
    assert.match(blog, /href="\/blog\/preview-post\/"/);
    assert.match(post, /Example post content/);
    assert.match(post, /datetime="2020-01-02"/);
    assert.match(blog, /href="\/blog\/" aria-current="page">Blog<\/a>/);
    assert.match(post, /href="\/blog\/" aria-current="page">Blog<\/a>/);
    assert.match(sidebar(blog), /https:\/\/docs\.tibiadata\.com\//);
    assert.equal(sidebar(post), sidebar(blog));
    const terms = read("terms");
    const privacy = read("privacy-policy");
    assert.match(terms, /The use of this website is subject to the following terms of use/);
    assert.match(privacy, /What personal data we collect and why we collect it/);
    assert.match(sidebar(terms), /href="\/contact\/"/);
    assert.match(sidebar(privacy), /href="\/faq\/"/);
    assert.match(sidebar(read("tags")), /href="\/about\/"/);
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});
