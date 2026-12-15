// scripts/blog.js writes posts.json from the Markdown files in blog/.
import posts from "./posts.json";

const SITE_TITLE = "Sebahattin Ozdemir, Senior Full-stack Engineer & Team Lead (Java Spring Boot, Angular, React)";

export const postAt = (slug) => posts.find((post) => post.slug === slug);

export const longDate = (date) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const pageTitle = (pathname) => {
  const [, section, slug] = pathname.split("/");
  if (section !== "blog") return SITE_TITLE;
  const post = postAt(slug);
  return `${post ? post.title : "Blog"} – Sebahattin Ozdemir`;
};

export default posts;
