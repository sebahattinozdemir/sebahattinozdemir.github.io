// Turns the Markdown files in blog/ into the posts of the Blog page. npm runs it by itself:
//   node scripts/blog.js        before start and build: writes src/data/posts.json, copies the pictures to public/blog
//   node scripts/blog.js pages  after build: gives every post its own HTML file, so a shared link shows its title
const fs = require("fs");
const path = require("path");
const { Marked } = require("marked");
const { homepage } = require("../package.json");

const root = path.join(__dirname, "..");
const isMarkdown = (file) => /\.(md|markdown)$/i.test(file);

const marked = new Marked({
  walkTokens(token) {
    // The post title is already an h2, so "##" in the text becomes an h3.
    if (token.type === "heading") token.depth = Math.min(token.depth + 1, 6);
    if (token.type === "image" && !/^(\w+:|\/)/.test(token.href)) {
      token.href = `/blog/${token.href.replace(/^\.\//, "")}`;
    }
  },
});

const ENTITIES = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" };
const plainText = (markdown) =>
  marked
    .parseInline(markdown)
    .replace(/<[^>]*>/g, "")
    .replace(/&(amp|lt|gt|quot|#39);/g, (entity) => ENTITIES[entity])
    .replace(/\s+/g, " ")
    .trim();
const escapeHtml = (text) => text.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// "Çalışma Notları" -> "calisma-notlari"
const toAddress = (name) =>
  name
    .toLowerCase()
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "post";

const summaryOf = (markdown) => {
  const texts = marked.lexer(markdown).filter((token) => token.type === "paragraph");
  const text = texts.map((token) => plainText(token.text)).find(Boolean) || "";
  return text.length > 180 ? text.replace(/^(.{1,180})\s.*$/, "$1…") : text;
};

const readPosts = (folder) => {
  const taken = new Set();
  const files = fs.existsSync(folder) ? fs.readdirSync(folder).sort() : [];

  return files
    .filter((file) => isMarkdown(file) && !/^readme\./i.test(file))
    .map((file) => {
      const [, day = "", rest] = file.replace(/\.\w+$/, "").match(/^(?:(\d{4}-\d{2}-\d{2})[-_ ]*)?(.*)$/);
      const name = rest || day;
      const text = fs.readFileSync(path.join(folder, file), "utf8").replace(/^﻿/, "").replace(/\r\n/g, "\n").trim();
      const heading = text.match(/^# +(.+)/);
      const body = heading ? text.slice(heading[0].length).trim() : text;
      const fallback = name.replace(/[-_]+/g, " ").trim();

      let slug = toAddress(name);
      while (taken.has(slug)) slug += "-2";
      taken.add(slug);

      return {
        slug,
        title: (heading && plainText(heading[1])) || fallback.charAt(0).toUpperCase() + fallback.slice(1),
        date: Number.isNaN(Date.parse(day)) ? "" : day,
        summary: summaryOf(body),
        html: marked.parse(body),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
};

const writePages = (build, posts) => {
  const page = fs.readFileSync(path.join(build, "index.html"), "utf8");
  const write = (address, title, summary) => {
    const url = `${homepage}${address}/`;
    const values = { "<title>": title, 'property="og:title" content="': title, 'property="og:url" content="': url };
    if (summary) Object.assign(values, { 'name="description" content="': summary, 'property="og:description" content="': summary });

    const html = Object.entries(values).reduce((text, [before, value]) => {
      const start = text.indexOf(before) + before.length;
      if (start < before.length) throw new Error(`${before} is missing from index.html`);
      return text.slice(0, start) + escapeHtml(value) + text.slice(start + text.slice(start).search(/["<]/));
    }, page);

    fs.mkdirSync(path.join(build, address), { recursive: true });
    fs.writeFileSync(path.join(build, address, "index.html"), html);
  };

  write("/blog", "Blog – Sebahattin Ozdemir");
  posts.forEach((post) => write(`/blog/${post.slug}`, `${post.title} – Sebahattin Ozdemir`, post.summary));
};

if (require.main === module) {
  const source = path.join(root, "blog");
  const posts = readPosts(source);

  if (process.argv[2] === "pages") {
    writePages(path.resolve(root, process.env.BUILD_PATH || "build"), posts);
  } else {
    const pictures = path.join(root, "public/blog");
    fs.writeFileSync(path.join(root, "src/data/posts.json"), JSON.stringify(posts));
    fs.rmSync(pictures, { recursive: true, force: true });
    if (fs.existsSync(source)) {
      fs.cpSync(source, pictures, { recursive: true, filter: (file) => !isMarkdown(file) && !file.endsWith(".DS_Store") });
    }
    console.log(`Blog: ${posts.length} ${posts.length === 1 ? "post" : "posts"}`);
  }
}

module.exports = { readPosts, writePages };
