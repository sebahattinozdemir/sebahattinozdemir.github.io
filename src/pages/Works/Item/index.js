import React from "react";
import "./index.scss";

const WorkItem = ({ image, title, description, stack, sourceCodeLink, demoLink }) => {
  return (
    <article className="work-item">
      <a className="work-item__image" href={demoLink} target="_blank" rel="noreferrer" aria-label={`${title}, live demo`}>
        <img src={image} alt="" loading="lazy" />
      </a>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
        <p className="work-item__stack">{stack}</p>
        <div className="work-item__links">
          <a className="button button--primary" href={demoLink} target="_blank" rel="noreferrer">
            <i className="fas fa-rocket" aria-hidden="true" /> Live demo
          </a>
          <a className="button" href={sourceCodeLink} target="_blank" rel="noreferrer">
            <i className="fas fa-code" aria-hidden="true" /> Source code
          </a>
        </div>
      </div>
    </article>
  );
};

export default WorkItem;
