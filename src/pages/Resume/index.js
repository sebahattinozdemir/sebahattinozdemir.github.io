import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import Title from "../common/Title";
import "./index.scss";
import ResumeItem from "./Item";
import { CV_FILE, education, internships, jobs, jobsWith, resumeLink } from "../../data/career";

const MAIN_SKILLS = ["Spring Boot", "Angular", "React", "Vue.js", "Go"];

const Resume = () => {
  const [params] = useSearchParams();
  const requested = params.get("stack");
  const skill = jobsWith(requested).length ? requested : null;
  const shown = skill ? jobsWith(skill) : jobs;
  const filters = skill && !MAIN_SKILLS.includes(skill) ? [...MAIN_SKILLS, skill] : MAIN_SKILLS;

  const renderJobs = (list) => list.map((job) => <ResumeItem key={job.id} job={job} skill={skill} />);

  return (
    <div className="page" id="resume">
      <Title icon="fa fa-briefcase">Experience</Title>
      <nav className="resume__filter" aria-label="Show jobs by skill">
        <Link to="/resume" aria-current={skill ? undefined : "true"}>
          All {jobs.length} jobs
        </Link>
        {filters.map((name) => (
          <Link key={name} to={resumeLink(name)} aria-current={skill === name ? "true" : undefined}>
            {name} <span>{jobsWith(name).length}</span>
          </Link>
        ))}
      </nav>

      {skill ? (
        renderJobs(shown)
      ) : (
        <>
          {renderJobs(jobs.filter((job) => !job.freelance))}
          <h3 className="resume__heading">Freelance and contract projects</h3>
          {renderJobs(jobs.filter((job) => job.freelance))}
          <h3 className="resume__heading">Education</h3>
          <ResumeItem job={education} />
          <h3 className="resume__heading">Internships, 2016 – 2017</h3>
          <ul className="resume__internships">
            {internships.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </>
      )}

      <a className="button button--primary resume__download" href={CV_FILE} download>
        <i className="fas fa-download" aria-hidden="true" /> Download CV
      </a>
    </div>
  );
};

export default Resume;
