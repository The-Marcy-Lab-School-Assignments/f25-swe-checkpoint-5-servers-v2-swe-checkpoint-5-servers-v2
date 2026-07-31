// TODO: Import the Task model


// TODO: Implement each controller function.
// Each controller should:
//   - Parse any needed data (e.g. route parameters, query strings, request body)
//   - Call the appropriate Task model method
//   - Send the appropriate response with the correct status code

module.exports.createTask = (req, res) => {
  // Expects a request body with a title
  // If title is missing, send an error message with the appropriate status code
  // Otherwise, create the task and send it back with the appropriate status code
};

module.exports.listTasks = (req, res) => {
  // Expects no request body
  // Get all tasks and send them with the appropriate status code
};

module.exports.getTask = (req, res) => {
  // Expects the id to be provided as a route parameter
  // Find the task that matches the id
  // If the task is not found, send an error message with the appropriate status code.
  // Otherwise, send the task with the appropriate status code.
};

module.exports.updateTask = (req, res) => {
  // Expects the id to be provided as a route parameter
  // Expects a request body that may include title, completed, or both
  // If neither title nor completed is provided, send an error message with the appropriate status code
  // Find the task that matches the id
  // If the task is not found, send an error message with the appropriate status code
  // Otherwise, send the updated task
};

module.exports.deleteTask = (req, res) => {
  // Expects the id to be provided as a route parameter
  // If the task is not found, send an error message with the appropriate status code
  // Otherwise, remove it from the "database" send the deleted task with the appropriate status code
};
