import { Router } from "express";
import employees from "../db/employees.js";

const router = Router();

// GET /employees
router.get("/", (req, res) => {
  res.json(employees);
});

// GET /employees/random
router.get("/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.json(employees[randomIndex]);
});

// GET /employees/:id
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const employee = employees.find((e) => e.id === id);

  if (!employee) {
    return res.status(404).json({ message: "Employee not found" });
  }

  res.json(employee);
});

// POST /employees
router.post("/", (req, res) => {
  if (!req.body || typeof req.body !== "object") {
    return res.status(400).json({ message: "Name is required" });
  }

  const { name } = req.body;

  if (!name || typeof name !== "string") {
    return res.status(400).json({ message: "Name is required" });
  }

  const newEmployee = {
    id: employees.length + 1,
    name
  };

  employees.push(newEmployee);

  res.status(201).json(newEmployee);
});


export default router;
