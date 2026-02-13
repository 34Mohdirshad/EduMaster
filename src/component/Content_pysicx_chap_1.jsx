import React from "react";

const Content_pysicx_chap_1 = () => {
  return (
    <div className="chapter-container">
      <h1 className="chapter-title">Physics - Chapter 1</h1>
      <h2 className="chapter-subtitle">Units and Measurements</h2>

      <section className="chapter-section">
        <h3>📘 Introduction</h3>
        <p>
          Physics is the fundamental science that deals with matter, energy,
          and their interactions. In this chapter, we study physical quantities,
          units, and measurement systems.
        </p>
      </section>

      <section className="chapter-section">
        <h3>📏 Fundamental Quantities</h3>
        <ul>
          <li>Length</li>
          <li>Mass</li>
          <li>Time</li>
          <li>Electric Current</li>
          <li>Temperature</li>
          <li>Amount of Substance</li>
          <li>Luminous Intensity</li>
        </ul>
      </section>

      <section className="chapter-section">
        <h3>📐 Important Formulas</h3>
        <div className="formula-box">
          <p>Speed = Distance / Time</p>
          <p>Density = Mass / Volume</p>
        </div>
      </section>

      <section className="chapter-section">
        <h3>📝 Practice Questions</h3>
        <ol>
          <li>What are SI units?</li>
          <li>Define dimensional analysis.</li>
          <li>What is the least count of a vernier caliper?</li>
        </ol>
      </section>

      <button className="start-quiz-btn">Start Quiz</button>
    </div>
  );
};

export default Content_pysicx_chap_1;
