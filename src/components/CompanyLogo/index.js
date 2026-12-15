import React from "react";
import argentex from "../../assets/companies/argentex.png";
import ekinoks from "../../assets/companies/ekinoks.png";
import ekip from "../../assets/companies/ekip.png";
import ge from "../../assets/companies/ge.png";
import invemo from "../../assets/companies/invemo.png";
import keytours from "../../assets/companies/keytours.png";
import metu from "../../assets/companies/metu.png";
import modaramo from "../../assets/companies/modaramo.png";
import sword from "../../assets/companies/sword.png";
import turkpages from "../../assets/companies/turkpages.png";
import "./index.scss";

// Every file is the same 288x180 canvas with the logo scaled to the same visual
// weight, so none of them needs its own size here.
const LOGOS = { argentex, ekinoks, ekip, ge, invemo, keytours, metu, modaramo, sword, turkpages };

const CompanyLogo = ({ id, name }) =>
  LOGOS[id] ? (
    <img className="company-logo" src={LOGOS[id]} alt={name} title={name} width="96" height="60" />
  ) : (
    <span className="company-logo company-logo--text">{name}</span>
  );

export default CompanyLogo;
