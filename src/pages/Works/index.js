import React from "react";
import { projects } from "./data";
import Title from "../common/Title";
import WorkItem from "./Item";

const Works = () => {
  return (
    <div className="page" id="works">
      <Title icon="fas fa-code">Projects</Title>
      {projects.map((project) => (
        <WorkItem key={project.sourceCodeLink} {...project} />
      ))}
    </div>
  );
};

export default Works;
