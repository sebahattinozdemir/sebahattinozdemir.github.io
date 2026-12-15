import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { longDate, postAt } from "../../../data/blog";
import "./index.scss";

const Post = () => {
  const post = postAt(useParams().slug);
  if (!post) return <Navigate to="/blog" replace />;

  return (
    <div className="page" id="post">
      <Link className="post__back" to="/blog">
        <i className="fas fa-arrow-left" aria-hidden="true" /> All posts
      </Link>
      <article>
        <h2 className="post__title">{post.title}</h2>
        {post.date && (
          <time className="post__date" dateTime={post.date}>
            {longDate(post.date)}
          </time>
        )}
        <div className="post__text" dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>
    </div>
  );
};

export default Post;
