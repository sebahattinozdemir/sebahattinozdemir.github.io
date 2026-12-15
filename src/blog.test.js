import fs from "fs";
import os from "os";
import path from "path";
import { readPosts, writePages } from "../scripts/blog";

const folderWith = (files) => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "blog-"));
  Object.entries(files).forEach(([name, text]) => fs.writeFileSync(path.join(folder, name), text));
  return folder;
};

test("a Markdown file becomes a post, newest first", () => {
  const posts = readPosts(
    folderWith({
      "README.md": "# How to write",
      "2026-01-05-Çalışma Notları.md": "# `@Transactional` & friends\r\n\r\nThe **short** version.\r\n\r\n## Why\r\n\r\n![Flow](flow.png)",
      "2026-12-15-second.md": "Only a text, without a title.",
      "diagram.png": "",
    })
  );

  expect(posts.map(({ slug, title, date, summary }) => [slug, title, date, summary])).toEqual([
    ["second", "Second", "2026-12-15", "Only a text, without a title."],
    ["calisma-notlari", "@Transactional & friends", "2026-01-05", "The short version."],
  ]);
  expect(posts[1].html).toContain("<h3>Why</h3>");
  expect(posts[1].html).toContain('src="/blog/flow.png"');
});

test("unusual files never stop the build", () => {
  const posts = readPosts(folderWith({ "empty.md": "", "2026-12-15.md": "# Day", "2026-99-99-a.md": "x", "a.md": "y" }));
  expect(posts.map(({ slug, title, date }) => [slug, title, date])).toEqual([
    ["2026-12-15", "Day", "2026-12-15"],
    ["a", "A", ""],
    ["a-2", "A", ""],
    ["empty", "Empty", ""],
  ]);
  expect(readPosts("/no/such/folder")).toEqual([]);
});

test("every post gets a page with its own title and description", () => {
  const build = folderWith({ "index.html": fs.readFileSync("public/index.html", "utf8").replace(/\s*\n\s*(?=content=)/g, " ") });
  writePages(build, [{ slug: "note", title: 'Why "A < B"?', summary: "Costs $& nothing." }]);
  const page = fs.readFileSync(path.join(build, "blog/note/index.html"), "utf8");
  expect(page).toContain("<title>Why &quot;A &lt; B&quot;? – Sebahattin Ozdemir</title>");
  expect(page).toContain('property="og:url" content="https://sebahattinozdemir.github.io/blog/note/"');
  expect(page).toContain('name="description" content="Costs $&amp; nothing."');
  expect(fs.readFileSync(path.join(build, "blog/index.html"), "utf8")).toContain("<title>Blog – Sebahattin Ozdemir</title>");
});
