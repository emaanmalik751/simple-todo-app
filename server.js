// Simple Express Server for DevOps Midterm (no database needed)
const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to parse data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Home Route
app.get("/", (req, res) => {
  res.send(`
    <h1>Welcome to My DevOps Midterm App 🚀</h1>
    <p>This is a simple Node.js app running without a database.</p>
    <p>Try visiting <a href="/api/todo">/api/todo</a> to see sample data.</p>
  `);
});

// ✅ Sample API Route
app.get("/api/todo", (req, res) => {
  res.json([
    { id: 1, task: "Run Node.js app locally" },
    { id: 2, task: "Build Docker image" },
    { id: 3, task: "Push to Docker Hub" },
    { id: 4, task: "Deploy to Azure Kubernetes Service" }
  ]);
});

// ✅ Start the Server
app.listen(PORT, () => {
  console.log(`✅ Server running successfully at http://localhost:${PORT}`);
});
