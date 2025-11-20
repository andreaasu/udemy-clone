import React from "react";
import { categoriesIntro, categories } from "../data/categories";

function Categories() {
  return (
    <section className="categories">
      <div className="section-header">
        <h2>{categoriesIntro.title}</h2>
        <p>{categoriesIntro.body}</p>
      </div>
      <div className="card-row">
        {categories.map((cat) => (
          <article key={cat.id} className="category-card">
            <div className="card-image-placeholder" />
            <div className="card-body">
              <span className="pill pill-muted">{cat.learnersLabel}</span>
              <h3>{cat.title}</h3>
              <span className="pill pill-accent">{cat.badge}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Categories;
