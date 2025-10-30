import express from "express";
import employees from "#db/employees";

const router = express.Router();

router.get("/", (req, res) => {
  res.send(employees);
});

// Note: this middleware has to come first! Otherwise, Express will treat
// "random" as the argument to the `id` parameter of /employees/:id.
router.get("/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  const employee = employees[randomIndex];

  if (!employee || !employee.id || !employee.name) {
    return res.status(500).send("Invalid employee data");
  }

  res.json(employees[randomIndex]);
});

router.get("/:id", (req, res) => {
  const { id } = req.params;

  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.json(employee);
});

let nextId = employees.reduce((max, e) => Math.max(max, e.id), 0) + 1;

router.post("/", (req, res) => {
  if (!req.body || typeof req.body !== "object") {
    return res.status(400).send("Invalid request, body is required");
  }

  const { name } = req.body;

  if (!name || typeof name !== "string") {
    return res.status(400).send("Invalid request, name is required");
  }

  const newEmployee = {
    id: nextId++,
    name,
  };

  employees.push(newEmployee);
  res.status(201).json(newEmployee);
});

export default router;
