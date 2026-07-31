// A helper for generating unique IDs. Invoke it to generate the next unique id
let id = 1;
const getId = () => id++;

// TODO: Create an in-memory "database" array with 2-3 starter tasks.
// Each task should have an id (from getId), a title, and a completed
// field set to false.

const tasks = [
    {
        id: getId(),
        title: "Finish Express server",
        completed: false
    },
    {
        id: getId(),
        title: "Practice JavaScript",
        completed: false
    },
    {
        id: getId(),
        title: "Build TaskFlow",
        completed: false
    }
];


// TODO: Create a new task and add it to the array. Return the new task.
// New tasks always start with completed: false.
export const create = (title) => {
    const newTask = {
        id: getId(),
        title: title,
        completed: false
    };

    tasks.push(newTask);
    return newTask;
};

// TODO: Return a copy of all tasks.
export const list = () => {
    return [...tasks];
};

// TODO: Find and return a single task by its ID.
export const find = (id) => {
    return tasks.find((task) => task.id === id);
};

// TODO: Update a task's title and/or completed status.
// The updates object may contain a title (string), a completed (boolean), or both.
// Return the updated task, or null if not found.
export const update = (id, updates) => {
    const task = tasks.find((task) => task.id === id);

    if (!task) {
        return null;
    }

    if (updates.title !== undefined) {
        task.title = updates.title;
    }

    if (updates.completed !== undefined) {
        task.completed = updates.completed;
    }

    return task;
};

// TODO: Remove a task from the array. Return the deleted task,
// or null if not found.
export const destroy = (id) => {
    const task = tasks.find((task) => task.id === id);

    if (!task) {
        return null;
    }

    const index = tasks.findIndex((task) => task.id === id);

    tasks.splice(index, 1);

    return task;
};
