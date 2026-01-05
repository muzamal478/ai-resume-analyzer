"use client";
import React, { useState } from "react";

export default function UploadResume() {
  const [file, setFile] = useState<File | null>(null);
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);

    const formData = new FormData();
    formData.append("resume", file);

    const res = await fetch("/api/upload", { method: "POST", body: formData });
    const data = await res.json();
    setResults(data.results);
    setLoading(false);
  };

  return (
    <section className="upload-section fade-in" id="upload">
      <div className="upload-container" style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto" }}>
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Upload Your Resume</h2>

        <input type="file" id="resume-upload" onChange={handleFileChange} />

        <label htmlFor="resume-upload" className="upload-label">
          {file ? file.name : "Select File"}
        </label>

        <button className="button mt-4" onClick={handleUpload}>
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>

        {results && (
          <div className="result-cards" style={{ marginTop: "3rem" }}>
            {results.map((r: any, idx: number) => (
              <div key={idx} className="card">
                <h3>{r.title}</h3>
                <p>{r.description}</p>
                {r.score !== undefined && (
                  <div className="score-bar">
                    <div className="score-fill" style={{ width: `${r.score}%` }}></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
