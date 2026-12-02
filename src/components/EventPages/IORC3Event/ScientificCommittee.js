import React from "react";
import "./ScientificCommittee.scss";

const members = [
  {
    name: "Gaurav Singh Kushwah",
    designation:
      "Associate University Dean (Academics); Director (SNPMMB); Senior Assistant Director (SPES)",
    affiliation:
      "School of Physical Education and Sports (SPES)",
  },
  {
    name: "Avinash Kharel",
    designation:
      "Dean, Regional Campuses and Centres; Dean, Affiliation and Accreditation; Dean, Internship and Placement; Assistant Professor, School of Physical Education and Sports",
    affiliation: "School of Physical Education and Sports (SPES)",
  },
  {
    name: "Utsav Chaware",
    designation:
      "Director, Bharat Centre of Olympic Research and Education (BCORE); Assistant Professor, School of Physical Education and Sports",
    affiliation: "BCORE",
  },
  {
    name: "Yash Sharma",
    designation:
      "Director SPES",
    affiliation: "School of Physical Education and Sports (SPES)",
  },
  {
    name: "Sonika Bisht",
    designation: "Research Officer",
    affiliation: "BCORE",
  },
  {
    name: "Animesh Jain",
    designation: "Assistant Professor",
    affiliation: "School of Physical Education and Sports (SPES)",
  },
  {
    name: "Debraj Bhattacharya",
    designation: "Assistant Professor",
    affiliation: "BCORE",
  },
  {
    name: "Phurailatpam Laxmikumari Devi",
    designation: "Assistant Professor",
    affiliation: "School of Physical Education and Sports (SPES)",
  },
  {
    name: "Shivam Thakur",
    designation: "Assistant Professor",
    affiliation: "School of Physical Education and Sports (SPES)",
  },
];

export default function ScientificCommittee() {
  return (
    <section className="irc-sc-section" id="scientific-committee">
      <div className="irc-sc-section__background" aria-hidden="true">
        <span className="irc-sc-section__orb irc-sc-section__orb--one" />
        <span className="irc-sc-section__orb irc-sc-section__orb--two" />
      </div>

      <div className="irc-sc-container">
        <header className="irc-sc-heading">
          <span className="irc-sc-heading__eyebrow">IORC 2027 · Committee</span>
          <h2 className="irc-sc-heading__title">Scientific Committee</h2>
          <p className="irc-sc-heading__lead">
            Meet the academic and institutional leaders supporting the 3rd
            International Olympic Research Conference.
          </p>
        </header>

        <ol className="irc-sc-grid">
          {members.map((member, index) => (
            <li className="irc-sc-card" key={member.name}>
              <article>
                <div className="irc-sc-card__top">
                  <span className="irc-sc-card__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="irc-sc-card__mark" aria-hidden="true">
                    {member.name
                      .split(" ")
                      .slice(0, 2)
                      .map((part) => part[0])
                      .join("")}
                  </span>
                </div>

                <h3 className="irc-sc-card__name">{member.name}</h3>

                {member.designation && (
                  <div className="irc-sc-card__detail">
                    <span className="irc-sc-card__label">Designation</span>
                    <p>{member.designation}</p>
                  </div>
                )}

                <div className="irc-sc-card__detail irc-sc-card__detail--affiliation">
                  <span className="irc-sc-card__label">Affiliation</span>
                  <p>{member.affiliation}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>

        <footer className="irc-sc-footer">
          <span>BCORE × RASHTRIYA RAKSHA UNIVERSITY</span>
          <span className="irc-sc-footer__line" />
          <span>3RD INTERNATIONAL OLYMPIC RESEARCH CONFERENCE</span>
        </footer>
      </div>
    </section>
  );
}
