import express from "express";
import employeesRouter from "./routes/employee.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

app.use("/employees", employeesRouter);

app.use((err, req, res, next) => {
  console.error(err);

  res
    .status(500)
    .json({ error: err.message, message: "Something went wrong!" });
});

export default app;
