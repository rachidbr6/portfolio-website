import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./styles/About.css";
import { config } from "../config";

const groups = config.about.stack;
const layers = groups.flatMap((group) => group.layers);
// Index of each group's first layer in the flat list.
const groupStarts = groups.map((_, g) =>
  groups.slice(0, g).reduce((n, group) => n + group.layers.length, 0)
);

const About = () => {
  const [hook, ...rest] = config.about.description.split("\n\n");
  const [active, setActive] = useState(0);
  const stackRef = useRef<HTMLDivElement>(null);

  // One draw-in, from infrastructure up to people, the first time the stack
  // is on screen. Without IntersectionObserver or with reduced motion, it
  // simply stays drawn.
  useEffect(() => {
    const el = stackRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("will-draw");
    // Fires once the stack's top passes 75% of the screen height, whatever
    // the stack's own height (a ratio threshold could never be met on a
    // screen shorter than the stack).
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.classList.add("is-drawn");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -25% 0px", threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <div className="about-photo">
          <img src="/images/rachid.jpg" alt="Rachid Bourjila" loading="lazy" decoding="async" width={900} height={940} />
        </div>
        <h3 className="title">{config.about.title}</h3>
        <p className="para hook">{hook}</p>
        <div className="about-body">
          {rest.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <div
          className="about-stack"
          ref={stackRef}
          role="group"
          aria-label="The stack I work across, from people to infrastructure"
        >
          {groups.map((group, g) => (
            <div key={group.profile} className="stack-group">
              <div className="stack-rows">
                {group.layers.map((layer, j) => {
                  const i = groupStarts[g] + j;
                  return (
                    <button
                      key={layer.name}
                      type="button"
                      className={`stack-row${i === active ? " is-active" : ""}`}
                      style={{ "--order": layers.length - 1 - i } as CSSProperties}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setActive(i)}
                    >
                      <span className="stack-node" aria-hidden="true" />
                      <span className="stack-name">{layer.name}</span>
                      <span className="stack-skills">{layer.skills}</span>
                      <span className="about-sr-only">{layer.proof}</span>
                    </button>
                  );
                })}
              </div>
              <span className="stack-profile">{group.profile}</span>
            </div>
          ))}
          {/* Visual echo of the active layer's proof; screen readers get it inside each button. */}
          <p className="stack-proof" aria-hidden="true">
            {layers[active].proof}
          </p>
        </div>
        <p className="about-closing">{config.about.closing}</p>
      </div>
    </div>
  );
};

export default About;
