import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/pages/_assignment-list.scss";

const AssignmentList = () => {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const response = await fetch("/api/assignments");
      if (!response.ok) {
        throw new Error("Failed to fetch assignments");
      }
      const data = await response.json();
      setAssignments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getDifficultyClass = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return "assignment-card__difficulty--easy";
      case "medium":
        return "assignment-card__difficulty--medium";
      case "hard":
        return "assignment-card__difficulty--hard";
      default:
        return "assignment-card__difficulty--medium";
    }
  };

  if (loading) {
    return <div className="loading">Loading assignments...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="assignment-list">
      <div className="assignment-list__container">
        <h2 className="assignment-list__title">SQL Assignments</h2>
        <div className="assignment-list__grid">
          {assignments.map((assignment) => (
            <div key={assignment.id} className="assignment-card">
              <div
                className={`assignment-card__difficulty ${getDifficultyClass(assignment.difficulty)}`}
              >
                {assignment.difficulty}
              </div>
              <h3 className="assignment-card__title">{assignment.title}</h3>
              <p className="assignment-card__description">
                {assignment.description}
              </p>
              <Link
                to={`/assignment/${assignment.id}`}
                className="assignment-card__button"
              >
                Start Assignment
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AssignmentList;
