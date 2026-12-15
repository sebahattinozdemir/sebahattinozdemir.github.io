import React, { useContext } from "react";
import { Link } from "react-router-dom";
import "./index.scss";
import { ThemeContext } from "../../context/ThemeContext";
import { resumeLink } from "../../data/career";

const SKILLS = [
  { name: "Spring Boot", label: "Java Spring Boot", theme: "spring" },
  { name: "Angular", theme: "angular" },
  { name: "React", theme: "react" },
  { name: "Vue.js", theme: "vue" },
  { name: "TypeScript", theme: "javascript" },
  { name: "Next.js", theme: "react" },
  { name: "Nuxt.js", theme: "vue" },
  { name: "NgRx", theme: "ngrx" },
  { name: "Redux", theme: "redux" },
  { name: "Node.js", theme: "node" },
  { name: "Go" },
];

const Skills = () => {
  const { changeTheme, resetTheme } = useContext(ThemeContext);

  return (
    <div className="skills">
      <h2>Skills, and the jobs I used them in</h2>
      <ul onMouseLeave={resetTheme}>
        {SKILLS.map(({ name, label = name, theme }, index) => (
          <li key={name}>
            <Link
              to={resumeLink(name)}
              className={index === 0 ? "skills__main" : undefined}
              onMouseEnter={() => changeTheme(theme)}
              onFocus={() => changeTheme(theme)}
              onBlur={resetTheme}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Skills;
