import express from "express";
import path from "path";

// TODO: Import your controllers from ./controllers/taskControllers.js

import {
    createTask,
    listTasks,
    getTask,
    updateTask,
    deleteTask,
} from "./controllers/taskControllers.js";


const app = express();

/////////////////////
// Middleware
/////////////////////

// TODO: Create a logRoutes middleware function that logs the method and
// originalUrl of every incoming request, along with the current time.
const logRoutes = (req, res, next) => {
    console.log(req.method, req.originalUrl, new Date());

    next();
};

app.use(logRoutes);

// TODO: Add the express.json() middleware to parse JSON request bodies.
app.use(express.json());

// TODO: Serve the frontend/ folder as static assets using express.static()
app.use(express.static("frontend"));

/////////////////////
// Endpoints
/////////////////////

// TODO: Define RESTful endpoints for managing tasks.

app.get("/api/tasks", listTasks);
app.get("/api/tasks/:id", getTask);
app.post("/api/tasks", createTask);
app.patch("/api/tasks/:id", updateTask);
app.delete("/api/tasks/:id", deleteTask);

const port = 8080;
app.listen(port, () => console.log(`Server is running at http://localhost:${port}`));
