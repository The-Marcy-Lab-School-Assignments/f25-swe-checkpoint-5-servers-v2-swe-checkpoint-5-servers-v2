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

| Method   | Endpoint         | Request Body                                   | Description                         | Success Response  |
| -------- | ---------------- | ---------------------------------------------- | ----------------------------------- | ----------------- |
| `POST`   | `/api/tasks`     | `{ "title": "..." }`                           | Create a new task                   | The created task  |
| `GET`    | `/api/tasks`     | —                                              | Get all tasks                       | An array of tasks |
| `GET`    | `/api/tasks/:id` | —                                              | Get a single task by ID             | The matching task |
| `PATCH`  | `/api/tasks/:id` | `{ "title": "...", "completed": true\|false }` | Update a task's title and/or status | The updated task  |
| `DELETE` | `/api/tasks/:id` | —                                              | Delete a task                       | The deleted task  |

Every response — success or failure — must be sent with the status code that correctly
describes the outcome. Part of your job is deciding which code that is (see
[Concepts Covered](#concepts-covered) for the codes in play).

**Error responses:**

These requests are invalid and must be rejected with an error status code and a body shaped
like `{ "message": "..." }` instead of a task:
- A request for a task ID that doesn't exist (`GET`, `PATCH`, or `DELETE`)
- A `POST` request with no `title` in the body
- A `PATCH` request whose body contains neither `title` nor `completed`

**Task shape:**

Each task has three fields:

```json
{ "id": 1, "title": "Buy groceries", "completed": false }
```

### Step 1: Set Up the Express App

In `server/index.js`, get a working Express app running on port `8080` that:
1. Logs the method and URL of every incoming request (along with the current time) to the terminal, using a custom `logRoutes` middleware — and still goes on to handle the request
2. Can read JSON request bodies
3. Serves the provided `frontend/` folder, so visiting `http://localhost:8080` in the browser loads the app

Middleware must be in place before any request reaches a route.

### Step 2: Build the Model

In `server/models/taskModel.js`, complete the in-memory data model. When you're done:
1. The module starts with 2-3 tasks already in its "database", each matching the task shape above. Use the `getId()` helper so every task gets a unique ID.
2. All 5 methods work: `create`, `list`, `find`, `update`, `destroy`
3. A newly created task is not completed
4. `update` can change a task's title, its completed status, or both at once, leaving any field it wasn't given untouched
5. Callers can read and change tasks only through these 5 methods — the array itself stays private to the module
6. The model knows nothing about HTTP: no `req`, no `res`, no status codes

### Step 3: Build the Controllers

In `server/controllers/taskControllers.js`, complete all 5 controller functions: `createTask`, `listTasks`, `getTask`, `updateTask`, `deleteTask`. Each one is responsible for the HTTP layer only:
1. Pull whatever data it needs out of the request
2. Ask the model to do the work — controllers should never touch the tasks array themselves
3. Send back the response described in the API Reference above, with a status code that matches the outcome
4. Reject the invalid requests listed under **Error responses** with a `message` instead of a task

### Step 4: Define REST Endpoints

In `server/index.js`, wire the controllers up to the 5 endpoints in the API Reference table so that the frontend works end to end. Your routes should follow REST conventions, and requests should still pass through your middleware first.

## Testing with Curl

After your server is working, use `curl` to test each endpoint.

You must demonstrate:
1. A `GET` retrieving all tasks
2. A `GET` with a valid ID returning that task, and its status code
3. A `GET` with an invalid ID returning an error, and its status code
4. A `POST` creating a new task, and its status code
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

**Model (10 pts)**
- [ ] The tasks array is private to the module (don't export it)
- [ ] The module starts with 2-3 starter tasks matching the task shape
- [ ] `create()` adds a new, not-yet-completed task and returns it
- [ ] Every task ends up with a unique `id`
- [ ] `list()` returns a copy of all tasks
- [ ] `find()` returns the task with the given ID when it exists
- [ ] `update()` can change `title`, `completed`, or both, leaves other fields alone, and returns the updated task
- [ ] `destroy()` removes the task from the "database" and returns it
- [ ] `find()`, `update()` and `destroy()` return `null` to the caller when no such task exists
- [ ] Model methods do not use `req` or `res` (proper separation of concerns)

**Controllers (10 pts)**
- [ ] Controllers import and use the model (no direct array manipulation)
- [ ] `createTask` creates a task from the request body and responds with it
- [ ] `listTasks` sends the full list of tasks
- [ ] `getTask` responds with the task matching the ID in the URL
- [ ] `updateTask` applies a `title`, a `completed`, or both, and responds with the updated task
- [ ] `deleteTask` removes the task matching the ID in the URL and responds with it
- [ ] `getTask`, `updateTask`, and `deleteTask` each respond with an error object in the shape of `{ message }` when the task doesn't exist
- [ ] `createTask` rejects a request with no `title`, responding with an error object in the shape of `{ message }`
- [ ] `updateTask` rejects a body containing neither `title` nor `completed`, responding with an error object in the shape of `{ message }`
- [ ] No model logic lives in controllers (separation of concerns)

**REST Endpoints (4 pts)**
- [ ] Routes follow REST conventions (correct methods + URL patterns)
- [ ] Path parameters are used for single-resource endpoints (`:id`)
- [ ] All 5 CRUD routes are defined
- [ ] Routes are defined after middleware registration
