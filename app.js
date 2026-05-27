import express from "express";
import employeesRouter from "./routes/employees.js";

const app = express();

// Needed for POST requests
app.use(express.json());

// Mount the employees router
app.use("/employees", employeesRouter);

// Root route stays here
app.get("/", (req, res) => {
  res.send("Hello employees!");
});

// Catch‑all error handler (required by rubric)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

export default app;
