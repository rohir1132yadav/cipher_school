const express = require("express");
const router = express.Router();

// Mock assignments data - in production, this would come from MongoDB
const assignments = [
  {
    id: 1,
    title: "Basic SELECT Query",
    description: "Learn the fundamentals of SELECT statements",
    difficulty: "Easy",
    question:
      "Write a SQL query to select all columns from the employees table.",
    sampleData: `employees table:
+----+-------+--------+-----------+--------+
| id | name  | salary | department | manager|
+----+-------+--------+-----------+--------+
| 1  | John  | 50000  | IT        | NULL   |
| 2  | Jane  | 60000  | HR        | 1      |
| 3  | Bob   | 55000  | IT        | 1      |
+----+-------+--------+-----------+--------+`,
    template: "SELECT * FROM employees;",
  },
  {
    id: 2,
    title: "WHERE Clause",
    description: "Filter results using WHERE conditions",
    difficulty: "Easy",
    question: "Write a SQL query to find all employees in the IT department.",
    sampleData: `employees table:
+----+-------+--------+-----------+--------+
| id | name  | salary | department | manager|
+----+-------+--------+-----------+--------+
| 1  | John  | 50000  | IT        | NULL   |
| 2  | Jane  | 60000  | HR        | 1      |
| 3  | Bob   | 55000  | IT        | 1      |
+----+-------+--------+-----------+--------+`,
    template: "SELECT * FROM employees WHERE department = 'IT';",
  },
  {
    id: 3,
    title: "JOIN Operations",
    description: "Combine data from multiple tables",
    difficulty: "Medium",
    question:
      "Write a SQL query to show employee names with their manager names.",
    sampleData: `employees table:
+----+-------+--------+-----------+--------+
| id | name  | salary | department | manager|
+----+-------+--------+-----------+--------+
| 1  | John  | 50000  | IT        | NULL   |
| 2  | Jane  | 60000  | HR        | 1      |
| 3  | Bob   | 55000  | IT        | 1      |
+----+-------+--------+-----------+--------+

Expected result:
+------------+-------------+
| employee   | manager     |
+------------+-------------+
| Jane       | John        |
| Bob        | John        |
+------------+-------------+`,
    template: `SELECT e1.name as employee, e2.name as manager
FROM employees e1
JOIN employees e2 ON e1.manager = e2.id;`,
  },
  {
    id: 4,
    title: "GROUP BY and Aggregate Functions",
    description: "Group data and calculate aggregates",
    difficulty: "Medium",
    question: "Write a SQL query to find the average salary by department.",
    sampleData: `employees table:
+----+-------+--------+-----------+--------+
| id | name  | salary | department | manager|
+----+-------+--------+-----------+--------+
| 1  | John  | 50000  | IT        | NULL   |
| 2  | Jane  | 60000  | HR        | 1      |
| 3  | Bob   | 55000  | IT        | 1      |
| 4  | Alice | 65000  | HR        | 1      |
+----+-------+--------+-----------+--------+

Expected result:
+-----------+--------------+
| department| avg_salary   |
+-----------+--------------+
| IT        | 52500.00     |
| HR        | 62500.00     |
+-----------+--------------+`,
    template: `SELECT department, AVG(salary) as avg_salary
FROM employees
GROUP BY department;`,
  },
  {
    id: 5,
    title: "Complex Subqueries",
    description: "Use subqueries for advanced filtering",
    difficulty: "Hard",
    question:
      "Find employees who earn more than the average salary in their department.",
    sampleData: `employees table:
+----+-------+--------+-----------+--------+
| id | name  | salary | department | manager|
+----+-------+--------+-----------+--------+
| 1  | John  | 50000  | IT        | NULL   |
| 2  | Jane  | 60000  | HR        | 1      |
| 3  | Bob   | 55000  | IT        | 1      |
| 4  | Alice | 65000  | HR        | 1      |
| 5  | Charlie| 70000 | IT        | 1      |
+----+-------+--------+-----------+--------+

Expected result:
+-------+--------+-----------+--------+
| name  | salary | department | above_avg |
+-------+--------+-----------+--------+
| Bob   | 55000  | IT        | true     |
| Alice | 65000  | HR        | true     |
| Charlie| 70000 | IT        | true     |
+-------+--------+-----------+--------+`,
    template: `SELECT name, salary, department,
       CASE WHEN salary > dept_avg THEN true ELSE false END as above_avg
FROM employees e
JOIN (
    SELECT department, AVG(salary) as dept_avg
    FROM employees
    GROUP BY department
) dept_avgs ON e.department = dept_avgs.department;`,
  },
];

// GET /api/assignments - Get all assignments
router.get("/", (req, res) => {
  try {
    const simplifiedAssignments = assignments.map((assignment) => ({
      id: assignment.id,
      title: assignment.title,
      description: assignment.description,
      difficulty: assignment.difficulty,
    }));

    res.json(simplifiedAssignments);
  } catch (error) {
    console.error("Error fetching assignments:", error);
    res.status(500).json({ error: "Failed to fetch assignments" });
  }
});

// GET /api/assignments/:id - Get specific assignment
router.get("/:id", (req, res) => {
  try {
    const assignmentId = parseInt(req.params.id);
    const assignment = assignments.find((a) => a.id === assignmentId);

    if (!assignment) {
      return res.status(404).json({ error: "Assignment not found" });
    }

    res.json(assignment);
  } catch (error) {
    console.error("Error fetching assignment:", error);
    res.status(500).json({ error: "Failed to fetch assignment" });
  }
});

module.exports = router;
