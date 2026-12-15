import React, { useContext } from "react";
import { Link } from "react-router-dom";
import "./index.scss";
import TypedText from "../TypedText";
import SocialLinks from "../SocialLinks";
import Skills from "../Skills";
import { ThemeContext } from "../../context/ThemeContext";
import { useAnimation } from "../../use/animation";
import { CV_FILE, profile } from "../../data/career";
import me from "../../assets/me.png";

const FOCUS = ["Java Spring Boot", "Microservices", "Angular", "React and Next.js", "Micro-frontends"];

const Profile = () => {
  const { backgroundImage } = useContext(ThemeContext);
  const { animation } = useAnimation();

  return (
    <div className="profile">
      <div className="profile__banner">
        <div
          className={`profile__backdrop ${animation}`}
          style={backgroundImage && { backgroundImage: `url(${backgroundImage})` }}
        />
        <img src={me} alt="Sebahattin Ozdemir" width="144" height="144" />
      </div>
      <div className="profile__content">
        <h1 className="profile__name">Sebahattin Ozdemir</h1>
        <p className="profile__role">{profile.title}</p>
        <TypedText dataText={FOCUS} />
        <ul className="profile__facts">
          <li>
            <i className="fas fa-location-dot" aria-hidden="true" /> Adana, Türkiye (GMT+3)
          </li>
          <li>
            <i className="fas fa-graduation-cap" aria-hidden="true" /> Computer Engineering, METU
          </li>
        </ul>
        <SocialLinks />
        <Skills />
      </div>
      <div className="profile__actions">
        <a className="button button--primary" href={CV_FILE} download>
          <i className="fas fa-download" aria-hidden="true" /> Download CV
        </a>
        <Link className="button" to="/contact">
          Contact me
        </Link>
      </div>
    </div>
  );
};

export default Profile;
