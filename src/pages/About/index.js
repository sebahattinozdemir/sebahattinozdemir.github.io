import React from "react";
import { Link } from "react-router-dom";
import "./index.scss";
import CompanyLogo from "../../components/CompanyLogo";
import { jobs, jobsWith, profile, resumeLink, talkingPoints, toolbox } from "../../data/career";

const OTHER_SKILLS = ["Angular", "React", "Vue.js", "Go"];

const About = () => {
  return (
    <div className="page" id="about">
      <h2 className="about__headline">I build the Spring Boot service and the Angular or React app on top, and lead the team that ships them.</h2>
      <p className="about__lead">{profile.summary}</p>

      <section className="spring">
        <h3>Java Spring Boot in four enterprise projects</h3>
        <ul>
          {jobs
            .filter((job) => job.springBoot)
            .map((job) => (
              <li key={job.id}>
                <CompanyLogo id={job.id} name={job.company} />
                <div>
                  <h4>{job.shortName}</h4>
                  <p>{job.springBoot}</p>
                </div>
              </li>
            ))}
        </ul>
        <Link to={resumeLink("Spring Boot")}>See what I did on each project</Link>
      </section>

      <section className="about__section">
        <h3>Ask me about</h3>
        <dl className="ask">
          {talkingPoints.map(([topic, context]) => (
            <div key={topic}>
              <dt>{topic}</dt>
              <dd>{context}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="about__section">
        <h3>Where I’ve used the rest</h3>
        <dl className="used">
          {OTHER_SKILLS.map((skill) => (
            <div key={skill}>
              <dt>
                <Link to={resumeLink(skill)}>{skill}</Link>
              </dt>
              <dd>
                {jobsWith(skill).map((job) => (
                  <CompanyLogo key={job.id} id={job.id} name={job.company} />
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="about__section">
        <h3>Full toolbox</h3>
        <dl className="toolbox">
          {toolbox.map(([group, tools]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{tools}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
};

export default About;
