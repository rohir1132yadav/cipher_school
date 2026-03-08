import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Editor from "@monaco-editor/react";
import "../styles/pages/_assignment-attempt.scss";

const AssignmentAttempt = () => {
  const { id } = useParams();
  const [assignment, setAssignment] = useState(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [executing, setExecuting] = useState(false);
  const [error, setError] = useState(null);
  const [hint, setHint] = useState("");
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    fetchAssignment();
  }, [id]);

  const fetchAssignment = async () => {
    try {
      const response = await fetch(`/api/assignments/${id}`);
      if (!response.ok) {
        throw new Error("Failed to fetch assignment");
      }
      const data = await response.json();
      setAssignment(data);
      setQuery(data.template || "");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const executeQuery = async () => {
    if (!query.trim()) return;

    setExecuting(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch("/api/execute", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: query,
          assignmentId: id,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Query execution failed");
      }

      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setExecuting(false);
    }
  };

  const getHint = async () => {
    setShowHint(true);
    if (hint) return; // Don't fetch if we already have a hint

    try {
      const response = await fetch("/api/hints", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          assignmentId: id,
          currentQuery: query,
          question: assignment?.question,
        }),
      });

      const data = await response.json();
      setHint(data.hint);
    } catch (err) {
      setHint("Unable to get hint at this time.");
    }
  };

  if (loading) {
    return <div className="loading">Loading assignment...</div>;
  }

  if (error && !assignment) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="assignment-attempt">
      <div className="assignment-attempt__container">
        <div className="assignment-attempt__question-panel">
          <h2>{assignment.title}</h2>
          <div className="question-content">{assignment.question}</div>
          {assignment.sampleData && (
            <div className="sample-data">
              <h3>Sample Data</h3>
              <pre>{assignment.sampleData}</pre>
            </div>
          )}
        </div>

        <div className="assignment-attempt__editor-section">
          <div className="editor-panel">
            <div className="editor-header">
              <h3>SQL Query</h3>
              <div className="editor-actions">
                <button
                  onClick={getHint}
                  className="hint-button"
                  disabled={showHint && !hint}
                >
                  {showHint ? "Hint Shown" : "Get Hint"}
                </button>
                <button
                  onClick={executeQuery}
                  disabled={executing || !query.trim()}
                  className="execute-button"
                >
                  {executing ? "Executing..." : "Execute Query"}
                </button>
              </div>
            </div>

            {showHint && hint && (
              <div className="hint-panel">
                <h4>Hint:</h4>
                <p>{hint}</p>
              </div>
            )}

            <div className="editor-container">
              <Editor
                height="300px"
                language="sql"
                value={query}
                onChange={setQuery}
                theme="vs-dark"
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  lineNumbers: "on",
                  roundedSelection: false,
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                }}
              />
            </div>
          </div>

          <div className="results-panel">
            <h3>Results</h3>
            {error && (
              <div className="error-message">
                <strong>Error:</strong> {error}
              </div>
            )}

            {results && (
              <div className="results-content">
                {results.columns && results.rows ? (
                  <div className="results-table-container">
                    <table className="results-table">
                      <thead>
                        <tr>
                          {results.columns.map((col, index) => (
                            <th key={index}>{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {results.rows.map((row, rowIndex) => (
                          <tr key={rowIndex}>
                            {row.map((cell, cellIndex) => (
                              <td key={cellIndex}>{String(cell)}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <div className="results-info">
                      {results.rows.length} row
                      {results.rows.length !== 1 ? "s" : ""} returned
                    </div>
                  </div>
                ) : (
                  <div className="success-message">
                    Query executed successfully
                    {results.message && <p>{results.message}</p>}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssignmentAttempt;
