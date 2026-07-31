# swe-checkpoint-5-servers-v2

**Table of Contents:**
- [Setup](#setup)
- [Concepts Covered](#concepts-covered)
- [Concepts Not Covered](#concepts-not-covered)
- [Section 1: Short Response (18 points)](#section-1-short-response-18-points)
- [Section 2: Build a Server (30 points)](#section-2-build-a-server-30-points)
  - [API Reference](#api-reference)
  - [Step 1: Set Up the Express App](#step-1-set-up-the-express-app)
  - [Step 2: Build the Model](#step-2-build-the-model)
  - [Step 3: Build the Controllers](#step-3-build-the-controllers)
  - [Step 4: Define REST Endpoints](#step-4-define-rest-endpoints)
- [Testing with Curl](#testing-with-curl)
- [Complete Code Grading Checklist (30 points)](#complete-code-grading-checklist-30-points)

**<details><summary>Asking ChatGPT for Help</summary>**

If you're stuck, you may use ChatGPT to clarify the assignment — but not to solve it for you. To do this, copy the meta-prompt below into ChatGPT along with the assignment question.

> You are acting as a tutor. Your job is to explain what this coding question is asking, clarify confusing wording, and highlight the relevant concepts students need to know — but do not provide the full solution or code that directly answers the question. Instead, focus on rephrasing the problem in simpler terms, identifying what's being tested, and suggesting what steps or thought processes might help. Ask guiding questions to ensure the student is thinking critically. Do not write the final function, algorithm, or code implementation.

Be mindful of your AI usage on assignments. AI can be a great tool to help your learning but it can also be detrimental if you let it do too much of the thinking for you.

</details>

## Setup

For guidance on setting up and submitting this assignment, refer to the Marcy Lab School Docs How-To guide for [Working with Short Response and Coding Assignments](https://marcylabschool.gitbook.io/marcy-lab-school-docs/how-tos/working-with-assignments#how-to-work-on-assignments).

```sh
git checkout -b draft   # switch to the draft branch before starting

npm i                   # install dependencies
npm run dev             # start the server with nodemon

git add -A              # add changed files to the staging area
git commit -m 'message' # create a commit with the changes
git push                # push the new commit to the remote repo
```

When you are finished, create a pull request and tag your instructor for review.

---

## Concepts Covered

- RESTful API design: HTTP methods, URL conventions, API contracts, and status codes
- MVC architecture: Model, View, Controller responsibilities and separation of concerns
- Express app creation with `express()` and `app.listen()`
- Custom middleware with `(req, res, next)` signature and the role of `next()`
- `express.json()` middleware for parsing JSON request bodies
- `express.static()` for serving a frontend from the same server
- URL parameters with `req.params`
- Request body with `req.body`
- HTTP status codes: `200`, `201`, `400`, `404`
- In-memory data store using a private array with `module.exports` named exports
- Updating multiple fields in a single PATCH request
- Error handling: returning appropriate status codes and error messages

## Concepts Not Covered

- Environment variables and `.env` files (covered in Lesson 6)
- Deployment to a cloud hosting provider (covered in Lesson 6)
- Protecting API keys using a server as a proxy (covered in Lesson 3)
- Persistent storage / databases (covered in Mod 6)
- Authentication and sessions (covered in Mod 6)
- CORS configuration
- `express.Router()` for modular routing
- Error-handling middleware (four-argument `(err, req, res, next)` functions)

---

## Section 1: Short Response (18 points)

There are 5 short response questions for you to answer in the [`short-response.md`](./short-response.md) file. Each question is worth 3 points for **technical content** and an additional 3 points can be earned for **writing quality** for a total of 18 points.

The questions assess your knowledge of:
1. REST API design and HTTP conventions
2. MVC architecture and separation of concerns
3. In-memory data stores and their limitations
4. Tracing a request through an Express server

---

## Section 2: Build a Server (30 points)

Build a working Express server with MVC architecture that powers the provided frontend application.

**Provided (do not modify):**
- `frontend/` — A frontend application (HTML, CSS, and JavaScript) that sends `fetch` requests to your server's API. If your server is implemented correctly, the frontend will work without any changes.
- `package.json` — Project configuration with `express` as a dependency

**Files you complete:**
- `server/index.js` — Express app setup, middleware, and endpoint definitions
- `server/models/taskModel.js` — In-memory data model
- `server/controllers/taskControllers.js` — Controller functions

### API Reference

The frontend expects the following API endpoints to exist on your server:

| Method   | Endpoint         | Request Body                                   | Description                         | Success Status |
| -------- | ---------------- | ---------------------------------------------- | ----------------------------------- | -------------- |
| `POST`   | `/api/tasks`     | `{ "title": "..." }`                           | Create a new task                   | `201`          |
| `GET`    | `/api/tasks`     | —                                              | Get all tasks                       | `200`          |
| `GET`    | `/api/tasks/:id` | —                                              | Get a single task by ID             | `200`          |
| `PATCH`  | `/api/tasks/:id` | `{ "title": "...", "completed": true\|false }` | Update a task's title and/or status | `200`          |
| `DELETE` | `/api/tasks/:id` | —                                              | Delete a task                       | `200`          |

**Error responses:**
- Return `404` with `{ "message": "..." }` when a task is not found
- Return `400` with `{ "message": "..." }` when `title` is missing on a `POST` request, or when neither `title` nor `completed` is provided on a `PATCH` request

**Task shape:**

Each task has three fields:

```json
{ "id": 1, "title": "Buy groceries", "completed": false }
```

### Step 1: Set Up the Express App

In `server/index.js`:
1. Create a `logRoutes` middleware function that logs the method and URL of every request (along with the current time) and calls `next()`
2. Register middleware in this order: `logRoutes`, `express.json()`, `express.static()`
3. The `express.static()` middleware should serve static assets from the `frontend/` folder
4. The server should listen on port `8080`

### Step 2: Build the Model

In `server/models/taskModel.js`:
1. Create an in-memory array with 2-3 starter tasks (each with an `id`, `title`, and `completed: false`). Use the `getId()` helper to assign each task's `id`.
2. Implement all 5 methods: `create`, `list`, `find`, `update`, `destroy`
3. `create(title)` should always set `completed` to `false` on the new task
4. `update(id, updates)` should accept an object that may contain a `title` (string), a `completed` (boolean), or both — merge these onto the existing task
5. Model methods should NOT use `req` or `res` — they only manage data

### Step 3: Build the Controllers

In `server/controllers/taskControllers.js`:
1. Import the task model methods
2. Implement all 5 controller functions: `createTask`, `listTasks`, `getTask`, `updateTask`, `deleteTask`
3. Each controller should parse inputs from `req`, call the appropriate model method, and send the response with the correct status code
4. Handle error cases:
   - Return `400` for a missing `title` on create
   - Return `400` for a `PATCH` body that contains neither `title` nor `completed`
   - Return `404` for a task that is not found

### Step 4: Define REST Endpoints

In `server/index.js`:
1. Import the controllers
2. Define all 5 RESTful routes (see the API Reference table above)
3. Routes should be defined after middleware registration

## Testing with Curl

After your server is working, use `curl` to test each endpoint.

You must demonstrate:
1. A `GET` retrieving all tasks
2. A `GET` with a valid ID showing a 200 response
3. A `GET` with an invalid ID showing a 404 response
4. A successful `POST` creating a new task (showing 201 status)
5. A `PATCH` updating a task's title
6. A `PATCH` marking a task as completed (`"completed": true`)
7. A `DELETE` removing a task
8. A follow-up `GET` confirming the task was deleted

For reference, you can send an HTTP request using `curl`. Paste these curl requests one at a time and inspect the responses (Note: the `-i` flag shows response headers, the `-X` flag sets the method, the `-H` flag sets the headers, and the `-d` flag sets the request body):

```sh
# GET All
curl http://localhost:8080/api/tasks -i

# GET One (invalid id)
curl http://localhost:8080/api/tasks/10000 -i

# GET One
curl http://localhost:8080/api/tasks/1 -i

# POST
curl http://localhost:8080/api/tasks -X POST -H "Content-Type: application/json" -d '{"title":"Buy groceries"}' -i

# PATCH (update title)
curl http://localhost:8080/api/tasks/1 -X PATCH -H "Content-Type: application/json" -d '{"title":"Updated Title"}'

# PATCH (mark as completed)
curl http://localhost:8080/api/tasks/1 -X PATCH -H "Content-Type: application/json" -d '{"completed":true}'

# DELETE
curl http://localhost:8080/api/tasks/1 -X DELETE

# GET All (confirm deletion)
curl http://localhost:8080/api/tasks -i
```

## Complete Code Grading Checklist (30 points)

**Express Setup (6 pts)**
- [ ] Express app is created and listens on a port
- [ ] `express.json()` middleware is registered
- [ ] `express.static()` serves the `frontend/` folder
- [ ] A custom `logRoutes` middleware logs method and URL for every request
- [ ] Middleware is registered before routes
- [ ] Server starts without errors

**Model (8 pts)**
- [ ] In-memory array is private to the module (not exported directly)
- [ ] `create()` returns a new task with a unique `id` and `completed: false`
- [ ] `list()` returns a copy of all tasks
- [ ] `find()` returns a single task by ID or `undefined`
- [ ] `update()` merges provided fields (`title`, `completed`) onto the existing task and returns the updated task, or returns `null` if not found
- [ ] `destroy()` removes and returns the task, or returns `null` if not found
- [ ] IDs are unique and auto-incrementing
- [ ] Model methods do not use `req` or `res` (proper separation of concerns)

**Controllers (12 pts)**
- [ ] Controllers import and use the model (no direct array manipulation)
- [ ] `createTask` reads `title` from `req.body`, returns `201` with the new task
- [ ] `createTask` returns `400` if `title` is missing
- [ ] `listTasks` sends the full list of tasks
- [ ] `getTask` parses `req.params.id` (converting to Number), returns `404` with message if not found
- [ ] `updateTask` parses params and body; accepts `title`, `completed`, or both
- [ ] `updateTask` returns `400` if neither `title` nor `completed` is present in the body
- [ ] `updateTask` returns `404` if the task is not found
- [ ] `deleteTask` parses `req.params.id`, returns `404` if not found
- [ ] All controllers send appropriate status codes
- [ ] Controllers are exported and imported properly
- [ ] No model logic lives in controllers (separation of concerns)

**REST Endpoints (4 pts)**
- [ ] Routes follow REST conventions (correct methods + URL patterns)
- [ ] Path parameters are used for single-resource endpoints (`:id`)
- [ ] All 5 CRUD routes are defined
- [ ] Routes are defined after middleware registration
