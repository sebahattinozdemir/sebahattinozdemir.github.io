import React from "react";
import { Link } from "react-router-dom";
import "./index.scss";
import CompanyLogo from "../../components/CompanyLogo";
import { jobs, jobsWith, resumeLink, talkingPoints, toolbox } from "../../data/career";

const OTHER_SKILLS = ["Angular", "React", "Vue.js", "Go"];

const About = () => {
  return (
    <div className="page" id="about">
      <h2 className="about__headline">I build the Angular front end and the Spring Boot service behind it.</h2>
      <p className="about__lead">
        Senior software engineer with 9+ years of commercial experience. I have shipped full-stack work for GE’s factories, the
        European Commission and a defence project, and rebuilt struggling front ends in fintech and travel. Mostly
        remote, with teams in the UK, the US, Greece and Cyprus.
      </p>

      <section className="spring">
        <h3>Java Spring Boot in three enterprise projects</h3>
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
