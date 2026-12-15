import React from "react";
import { Link } from "react-router-dom";
import Title from "../common/Title";
import posts, { longDate } from "../../data/blog";
import "./index.scss";

const Blog = () => {
  return (
    <div className="page" id="blog">
      <Title icon="fas fa-pen">Blog</Title>
      {posts.length === 0 && (
        <p className="blog__empty">
          No posts yet. My work so far is on the <Link to="/resume">resume</Link>.
        </p>
      )}
      {posts.map(({ slug, title, date, summary }) => (
        <article className="blog__item" key={slug}>
          <div className="blog__head">
            <h3>
              <Link to={`/blog/${slug}`}>{title}</Link>
            </h3>
            {date && <time dateTime={date}>{longDate(date)}</time>}
          </div>
          {summary && <p>{summary}</p>}
        </article>
      ))}
    </div>
  );
};

export default Blog;
