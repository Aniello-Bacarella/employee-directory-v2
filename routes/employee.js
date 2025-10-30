import express from "express";
import employees from "#db/employees";
import { N } from "vitest/dist/chunks/reporters.d.CfRkRKN2.js";

const router = express.Router();

router.get("/employees", (req, res) => {
  res.send(employees);
});

// Note: this middleware has to come first! Otherwise, Express will treat
// "random" as the argument to the `id` parameter of /employees/:id.
router.get("/employees/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

router.get("/employees/:id", (req, res) => {
  const { id } = req.params;

  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});

let nextId = employees.length;

router.post("/", (req, res) => {
  const { name } = req.body;

  if (!name || typeof name !== "string") {
    return res.status(400).send("Invalid request, name is required");
  }

  const newEmployee = {
    id: NextId++,
    name,
  };

  employees.push(newEmployee);
  res.status(201).send(newEmployee);
});

export default router;
