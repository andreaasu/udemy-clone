import React, { useState } from "react";
import { skillsHeader, skillTabs, featuredCourses } from "../data/skills";

function Skills() {
  const [activeTab, setActiveTab] = useState(skillTabs[0]);

  return (
    <section className="skills">
      <div className="section-header">
        <h2>{skillsHeader.title}</h2>
        <p>{skillsHeader.body}</p>
      </div>

      <div className="tabs">
        {skillTabs.map((tab) => (
          <button
            key={tab}
            className={tab === activeTab ? "tab active" : "tab"}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="card-row">
        {featuredCourses.map((course) => (
          <article key={course.id} className="course-card">
            <div className="card-image-placeholder" />
            <div className="card-body">
              <h3 className="course-title">{course.title}</h3>
              <p className="course-provider">{course.provider}</p>
              <div className="course-meta-row">
                <span className="pill pill-highlight">{course.label}</span>
                <span className="course-rating">
                  <span className="rating-score">{course.rating.toFixed(1)}</span>{" "}
                  <span className="rating-count">
                    ({course.ratingCount} ratings)
                  </span>
                </span>
              </div>
              <div className="course-price">{course.price}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
