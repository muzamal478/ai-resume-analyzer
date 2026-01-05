"use client";  // <-- Add this line at the top

import React, { useEffect } from "react";

interface ResultCard {
  title: string;
  description: string;
  score?: number;
}

const results: ResultCard[] = [
  { title: "Skills Match", description: "Your strongest skills & gaps", score: 85 },
  { title: "Experience Fit", description: "Experience vs job role", score: 78 },
  { title: "ATS Score", description: "Resume pass rate in ATS", score: 92 },
  { title: "Resume Feedback", description: "Formatting & content tips", score: 88 },
];

const Result = () => {
  useEffect(() => {
    // Animate score bars on mount
    results.forEach((_, i) => {
      const el = document.getElementById(`score-${i}`);
      if (el) el.style.width = `${results[i].score}%`;
    });
  }, []);

  return (
    <section id="result" className="fade-in result-section">
      <h2>Resume Analysis Results</h2>
      <div className="result-cards">
        {results.map((res, index) => (
          <div key={index} className="card">
            <h3>{res.title}</h3>
            <p>{res.description}</p>
            {res.score && (
              <div className="score-bar">
                <div id={`score-${index}`} className="score-fill"></div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Result;
