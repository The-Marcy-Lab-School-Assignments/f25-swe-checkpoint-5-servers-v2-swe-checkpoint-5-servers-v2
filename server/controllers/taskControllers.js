// TODO: Import the Task model
import * as Task from "../models/taskModel.js";

// TODO: Implement each controller function.
// Each controller should:
//   - Parse any needed data (e.g. route parameters, query strings, request body)
//   - Call the appropriate Task model method
//   - Send the appropriate response with the correct status code

export const createTask = (req, res) => {
  // Expects a request body with a title
  // If title is missing, send an error message with the appropriate status code
  // Otherwise, create the task and send it back with the appropriate status code
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({
      error: "Title is required"
    });
  }

  const task = Task.create(title);

  res.status(201).json(task);
};


export const listTasks = (req, res) => {
  // Expects no request body
  // Get all tasks and send them with the appropriate status code
  const tasks = Task.list();

  res.status(200).json(tasks);
};


export const getTask = (req, res) => {
  // Expects the id to be provided as a route parameter
  // Find the task that matches the id
  // If the task is not found, send an error message with the appropriate status code.
  // Otherwise, send the task with the appropriate status code.
  const id = Number(req.params.id);

  const task = Task.find(id);

  if (!task) {
    return res.status(404).json({
      error: "Task not found"
    });
  }

  res.status(200).json(task);
};
export const updateTask = (req, res) => {
  // Expects the id to be provided as a route parameter
  // Expects a request body that may include title, completed, or both
  // If neither title nor completed is provided, send an error message with the appropriate status code
  // Find the task that matches the id
  // If the task is not found, send an error message with the appropriate status code
  // Otherwise, send the updated task
  const id = Number(req.params.id);

  const { title, completed } = req.body;

  if (title === undefined && completed === undefined) {
    return res.status(400).json({
      error: "No updates provided"
    });
  }

  const updatedTask = Task.update(id, {
    title,
    completed
  });

  if (!updatedTask) {
    return res.status(404).json({
      error: "Task not found"
    });
  }

  res.status(200).json(updatedTask);
};


export const deleteTask = (req, res) => {
  // Expects the id to be provided as a route parameter
  // If the task is not found, send an error message with the appropriate status code
  // Otherwise, remove it from the "database" send the deleted task with the appropriate status code
  const id = Number(req.params.id);

  const deletedTask = Task.destroy(id);

  if (!deletedTask) {
    return res.status(404).json({
      error: "Task not found"
    });
  }

  res.status(200).json(deletedTask);
};
