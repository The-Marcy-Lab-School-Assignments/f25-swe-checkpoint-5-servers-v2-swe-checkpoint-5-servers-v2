// A helper for generating unique IDs. Invoke it to generate the next unique id
let id = 1;
const getId = () => id++;

// TODO: Create an in-memory "database" array with 2-3 starter tasks.
// Each task should have an id (from getId), a title, and a completed
// field set to false.



// TODO: Create a new task and add it to the array. Return the new task.
// New tasks always start with completed: false.
module.exports.create = (title) => {

};

// TODO: Return a copy of all tasks.
module.exports.list = () => {

};

// TODO: Find and return a single task by its ID.
module.exports.find = (id) => {

};

// TODO: Update a task's title and/or completed status.
// The updates object may contain a title (string), a completed (boolean), or both.
// Return the updated task, or null if not found.
module.exports.update = (id, updates) => {

};

// TODO: Remove a task from the array. Return the deleted task,
// or null if not found.
module.exports.destroy = (id) => {

};
