import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import Lenis from "lenis";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);
export let lenis: Lenis | null = null;

const Navbar = () => {
  useEffect(() => {
    // Initialize Lenis smooth scroll
    lenis = new Lenis({
      duration: 1.7,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.7,
      touchMultiplier: 2,
      infinite: false,
    });

    // Start paused
    lenis.stop();

    // Handle smooth scroll animation frame
    function raf(time: number) {
      lenis?.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Handle navigation links
    const links = document.querySelectorAll(".header ul a");
    const onLinkClick = (e: Event) => {
      if (window.innerWidth > 1024) {
        e.preventDefault();
        const elem = e.currentTarget as HTMLAnchorElement;
        const section = elem.getAttribute("data-href");
        if (section && lenis) {
          const target = document.querySelector(section) as HTMLElement;
          if (target) {
            lenis.scrollTo(target, {
              offset: 0,
              duration: 1.5,
            });
          }
        }
      }
    };
    links.forEach((elem) => elem.addEventListener("click", onLinkClick));

    // Handle resize
    const onResize = () => {
      lenis?.resize();
    };
    window.addEventListener("resize", onResize);

    // Freeze smooth scrolling while a project pop-up is open, and only resume
    // it afterwards if it was running before (e.g. not during the intro).
    let resumeAfterModal = false;
    const onProjectModal = (e: Event) => {
      if (!lenis) return;
      const open = (e as CustomEvent<{ open: boolean }>).detail?.open;
      if (open) {
        resumeAfterModal = resumeAfterModal || !lenis.isStopped;
        lenis.stop();
      } else if (resumeAfterModal) {
        resumeAfterModal = false;
        lenis.start();
      }
    };
    window.addEventListener("project-modal", onProjectModal);

    return () => {
      links.forEach((elem) => elem.removeEventListener("click", onLinkClick));
      window.removeEventListener("resize", onResize);
      window.removeEventListener("project-modal", onProjectModal);
      lenis?.destroy();
    };
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          RB
        </a>
        <a
          href="mailto:rachid.bourjila13@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          rachid.bourjila13@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
