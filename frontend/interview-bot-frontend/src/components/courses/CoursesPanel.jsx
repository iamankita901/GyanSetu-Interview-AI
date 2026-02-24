import { useMemo, useState } from "react";
import { courseCategories, courseLibrary } from "../../data/courseLibrary";

export default function CoursesPanel() {
  const [activeCategory, setActiveCategory] = useState("dsa");

  const currentCourses = useMemo(
    () => courseLibrary[activeCategory] || [],
    [activeCategory]
  );

  return (
    <section className="courses-panel">
      <div className="courses-header">
        <h2 className="panel-title">Courses Library</h2>
        <p className="panel-subtitle">
          Explore curated videos and playlists topic-wise for interview preparation.
        </p>
      </div>

      <div className="course-categories">
        {courseCategories.map(category => (
          <button
            key={category.id}
            className={`course-category-btn ${activeCategory === category.id ? "active" : ""}`}
            onClick={() => setActiveCategory(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="course-grid">
        {currentCourses.map(item => (
          <a
            key={`${activeCategory}-${item.title}`}
            className="course-card"
            href={item.url}
            target="_blank"
            rel="noreferrer"
          >
            <img className="course-thumb" src={item.thumbnail} alt={item.title} />
            <div className="course-meta">
              <span className={`course-type ${item.type}`}>{item.type}</span>
              <h3>{item.title}</h3>
              <p>{item.channel}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
