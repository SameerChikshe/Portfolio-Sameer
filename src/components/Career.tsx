import "./styles/Career.css";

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
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend Developer</h4>
                <h5>Monsoonfish</h5>
              </div>
              <h3>2023-25</h3>
            </div>
            <p>
              Shipped 4 projects for 3 clients across e-commerce, e-governance,
              and cybersecurity using React.js, Next.js, and TypeScript.
              Partnered with design and backend teams to build responsive UIs
              from Figma and align on REST API contracts.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineer</h4>
                <h5>Viridium.AI</h5>
              </div>
              <h3>2025-Present</h3>
            </div>
            <p>
              Delivering end-to-end features for an AI-driven regulatory
              compliance platform. Refactored the React codebase into
              feature-based modules and migrated the test suite from Selenium
              to Playwright, cutting runtime 6×.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
