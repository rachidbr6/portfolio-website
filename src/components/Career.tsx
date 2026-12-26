import "./styles/Career.css";
import { config } from "../config";

const getDisplayYear = (period: string) => {
  if (period.includes(" - ")) {
    const [start, end] = period.split(" - ");
    return `${start}-${end === "Present" ? "NOW" : end}`;
  }
  return period; // Single year like "2025"
};

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {config.experiences.map((exp, index) => (
            <div key={index} className="career-info-box">
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{exp.position}</h4>
                  <h5>{exp.company}</h5>
                </div>
                <h3 className={getDisplayYear(exp.period).includes("-") ? "is-range" : undefined}>
                  {getDisplayYear(exp.period)}
                </h3>
              </div>
              <div className="career-desc">
                <p>{exp.description}</p>
                {exp.steps && exp.steps.length > 0 && (
                  // role="list" keeps the list semantics Safari drops with list-style: none
                  <ol className="career-steps" role="list">
                    {exp.steps.map((step) => (
                      <li key={step.lead}>
                        <strong>{step.lead}</strong> {step.text}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
