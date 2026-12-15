import React from "react";
import CompanyLogo from "../../../components/CompanyLogo";
import "./index.scss";

const ResumeItem = ({ job, skill }) => {
  const { id, company, place, role, dates, points, stack } = job;

  return (
    <article className="job">
      <CompanyLogo id={id} name={company} />
      <div className="job__body">
        <div className="job__head">
          <h4>{role}</h4>
          {dates && <p className="job__dates">{dates}</p>}
        </div>
        <p className="job__company">
          <strong>{company}</strong>
          <span>{place}</span>
        </p>
        {points && (
          <ul className="job__points">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        {stack && (
          <ul className="job__stack">
            {stack.map((name) => (
              <li key={name} className={name === "Spring Boot" || name === skill ? "job__match" : undefined}>
                {name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
};

export default ResumeItem;
