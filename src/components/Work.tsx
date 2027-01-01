import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "Viridium Enterprise Platform",
    category: "AI Regulatory Compliance",
    tools: "React.js, TypeScript, Python, FastAPI, PostgreSQL, Playwright",
    image: "/images/placeholder.webp",
    points: [
      "Engineered a dual AI-model discriminator for the material extraction pipeline with field-level human-in-the-loop review.",
      "Owned a configurable Excel report export end to end: config UI, backend logic, and PostgreSQL queries.",
      "Implemented analytics dashboards with interactive charts, ranked insights, and data tables.",
    ],
  },
  {
    title: "D2C E-Commerce Storefronts",
    category: "E-Commerce",
    tools: "React.js, Next.js, Redux, SCSS, Firebase, Google Tag Manager",
    image: "/images/placeholder.webp",
    points: [
      "Built responsive, SEO-optimized storefronts for 4 live D2C brands: MuscleBlaze, HealthKart, HKVitals, TrueBasics.",
      "Supported 4 live storefronts in weekly sprints — shipping sale pages, fixing bugs, and addressing user feedback.",
      "Instrumented Clickstream, Firebase, and Google Tag Manager across all 4 brands for conversion analysis.",
    ],
  },
  {
    title: "Building Permit Portal – Djibouti",
    category: "E-Governance",
    tools: "React.js, JavaScript, SCSS, Microfrontends, REST APIs",
    image: "/images/placeholder.webp",
    points: [
      "Digitized the government building permit process with a responsive portal on a microfrontend architecture.",
      "Designed multi-step application submission workflows with REST API integration and smooth navigation.",
    ],
  },
  {
    title: "Endpoint Security Console",
    category: "Cybersecurity Dashboard",
    tools: "React.js, Next.js, TypeScript, Tailwind CSS, Recharts, TanStack Table",
    image: "/images/placeholder.webp",
    points: [
      "Developed a security monitoring dashboard from scratch from Figma designs.",
      "Built TanStack Table with sorting, search, and filtering over large security datasets.",
      "Visualized endpoint security insights with 3 animated Recharts chart types.",
    ],
  },
  {
    title: "Chat Support Portal",
    category: "Real-Time Support App",
    tools: "React.js, Next.js, TypeScript, Material UI, WebSockets, Playwright",
    image: "/images/placeholder.webp",
    points: [
      "Co-built a real-time support app from scratch with 5 core modules: login, ticket management, conversations, message threads, and profiles.",
      "Enabled real-time messaging with WebSockets and connected REST APIs for authentication and conversation data.",
    ],
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating],
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">{project.category}</p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                        <ul className="carousel-points">
                          {project.points.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage image={project.image} alt={project.title} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${
                  index === currentIndex ? "carousel-dot-active" : ""
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
