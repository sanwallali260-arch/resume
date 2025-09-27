"use client";

import { useState } from "react";

export default function AnalyzePage() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<string>("");

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const analyzeResume = async () => {
    if (!file) {
      alert("Please upload a resume file first!");
      return;
    }

    // For demo: Simulated AI analysis
    setResult(`
✅ Formatting: Good, but add more bullet points.
✅ Skills: Strong in JavaScript, Python. Missing Cloud/DevOps skills.
✅ Keywords: Add 'Machine Learning', 'Team Collaboration'.
⚠️ ATS Score: 65/100. Improve alignment with job descriptions.
    `);

    // Later: send file to backend AI model for real analysis
  };

  return (
    <section className="max-w-2xl mx-auto text-center p-6 border rounded-lg shadow bg-white">
      <h2 className="text-2xl font-bold mb-4 text-indigo-700">
        Upload Resume for Analysis
      </h2>

      <input
        type="file"
        accept=".pdf,.doc,.docx,.txt"
        className="mb-4 block mx-auto"
        onChange={handleFileUpload}
      />

      <button
        onClick={analyzeResume}
        className="bg-indigo-700 text-white px-6 py-2 rounded-lg hover:bg-indigo-800"
      >
        Analyze Resume
      </button>

      {result && (
        <div className="mt-6 text-left bg-gray-100 p-4 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-2">Analysis Report:</h3>
          <pre className="text-gray-800 whitespace-pre-wrap">{result}</pre>
        </div>
      )}
    </section>
  );
}
