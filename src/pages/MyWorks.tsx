import { useState } from "react";
import { Link } from "react-router-dom";
import { MdOutlineSlideshow } from "react-icons/md";
import { config } from "../config";
import ProjectModal from "../components/ProjectModal";
import { usePageMeta } from "../utils/usePageMeta";
import "./MyWorks.css";

const MyWorks = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  usePageMeta({
    title: "All Works — Rachid Bourjila",
    path: "/myworks",
  });

  return (
    <div className="myworks-page">
      <div className="myworks-header">
        <Link to="/" className="back-button" data-cursor="disable">
          ← Back to Home
        </Link>
        <h1>
          All <span>Works</span>
        </h1>
        <p>A collection of all my projects and creations</p>
      </div>

      <div className="myworks-grid">
        {config.projects.map((project, index) => (
          <button
            type="button"
            className="myworks-card"
            key={project.id}
            onClick={() => setOpenIndex(index)}
            aria-haspopup="dialog"
            data-cursor="disable"
          >
            <div className="myworks-card-number">0{index + 1}</div>
            <div className="myworks-card-image">
              <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
            </div>
            <div className="myworks-card-info">
              <h3>{project.title}</h3>
              <p className="myworks-card-category">{project.category}</p>
              <p className="myworks-card-description">{project.description}</p>
              <p className="myworks-card-tech">{project.technologies}</p>
              <span className="myworks-card-cta">
                <MdOutlineSlideshow aria-hidden="true" />
                View project
              </span>
            </div>
          </button>
        ))}
      </div>

      {openIndex !== null && (
        <ProjectModal project={config.projects[openIndex]} onClose={() => setOpenIndex(null)} />
      )}
    </div>
  );
};

export default MyWorks;
