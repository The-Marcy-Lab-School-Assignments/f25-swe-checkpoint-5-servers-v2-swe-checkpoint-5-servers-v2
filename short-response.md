# Short Response Questions

Answer each of these questions completely but concisely. Use the proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or Google but do NOT copy and paste definitions or explanations verbatim.

You can earn up to 3 points for each response's technical content and up to 3 points for writing quality. This assignment has 5 questions and is worth 18 points.

Before submitting your responses, use a spell checker / AI to ensure that you have no grammar or spelling mistakes.

## Question 1: REST API Design

One of these endpoints follows the REST conventions while the other does not. First, identify them correctly. Then explain what REST stands for and provide at least 3 qualities that make an endpoint "RESTful".

1. `GET /api/movies/:id/reviews`
2. `GET /movies/writeReview`

**Your Answer:**

`GET /api/movies/:id/reviews` follows REST conventions because it uses nouns to represent resources instead of verbs and clearly identifies the reviews that belong to a specific movie. The URL also shows the relationship between resources, with reviews nested under a movie. Since the request is retrieving data rather than modifying it, using the GET HTTP method is appropriate.

`GET /movies/writeReview is not RESTful` because it uses a verb `(writeReview)` in the URL. In REST, URLs should represent resources, while the HTTP method (GET, POST, PUT, PATCH, DELETE) defines the action being performed. If a user wanted to create a review, a more RESTful endpoint would be `POST /api/movies/:id/reviews`.

REST stands for **Representational State Transfer**.

Three qualities of a RESTful API are:

- **Resource-based URLs**: Endpoints represent resources using nouns, such as `/api/movies/:id/reviews`.
- **Uses standard HTTP methods**: **GET** retrieves data, **POST** creates data, **PUT** or **PATCH** updates data, and **DELETE** removes data.
- **Stateless**: Every request contains all the information needed for the server to process it, without relying on previous requests.

Another important REST principle is having a uniform interface, which makes APIs consistent, predictable, and easier for clients to use.

## Question 2: REST API Design

Complete the API contract below for a **Movie Review** app that lets users create, read, update, and delete reviews. We've provided the `GET /api/movies/:id/reviews` endpoint for you as an example:

- Method: `GET`
- Endpoint: 
- Request Body: None
- Description: Returns all reviews for the given movie

Your API contract must include:
* Get a single review for a particular movie by the review's id
* Post a review for a particular movie
* Update a review for a particular movie
* Delete a single review by the review's id

**Your Answer:**

## API Contract Movie Review App

### Get all reviews for a movie

**Method:** `GET`

**Endpoint:** `/api/movies/:id/reviews`

**Request Body:** `None`

**Description:** Returns all reviews for the given movie.

---

### Get a single review for a particular movie

**Method:** `GET`

**Endpoint:** `/api/movies/:movieId/reviews/:reviewId`

**Request Body:** `None`

**Description:** Returns a single review for the given movie by its review ID.

---

### Create a review for a particular movie

**Method:** `POST`

**Endpoint:** `/api/movies/:movieId/reviews`

**Request Body:**

```json
{
  "rating": 5,
  "comment": "Great movie!"
}
```

**Description:** Creates a new review for the given movie.

---

### Update a review for a particular movie

**Method:** `PUT` 

**Endpoint:** `/api/movies/:movieId/reviews/:reviewId`

**Request Body:**

```json
{
  "rating": 4,
  "comment": "Still a great movie!"
}
```

**Description:** Updates an existing review for the given movie.

---

### Delete a single review by its review ID

**Method:** `DELETE`

**Endpoint:** `/api/movies/:movieId/reviews/:reviewId`

**Request Body:** `None`

**Description:** Deletes a single review by its review ID.


## Question 3: MVC Architecture

What is the Model-View-Controller (MVC) architecture? Describe the responsibility of each layer. In an Express server, give a concrete example of logic that belongs in the **Model** and logic that belongs in the **Controller**, and explain why we separate them.

**Your Answer:**
**MVC** stands for **Model-View-Controller**, a software architecture pattern that separates an application into three layers so each has a specific responsibility.

**Model**: Manages the application's data and business logic. It communicates with the database by creating, reading, updating, and deleting data.
**View**: Handles what the user sees and displays data returned from the application. In a traditional MVC app this would be HTML templates, while in many modern applications the view is handled by a frontend framework like React.
**Controller**: Receives HTTP requests, validates input, calls the appropriate Model functions, and sends the HTTP response back to the client.

Express Example

**Model**:

```js
async function getReviewsByMovieId(movieId) {
  return db.query(
    "SELECT * FROM reviews WHERE movie_id = $1",
    [movieId]
  );
}
```
This belongs in the **Model** because it interacts directly with the database.

**Controller:**

```js
async function getMovieReviews(req, res) {
  const reviews = await Review.getReviewsByMovieId(req.params.movieId);
  res.json(reviews);
}
```

This belongs in the **Controller** because it handles the incoming request, calls the Model to retrieve the data, and sends the response to the client.

We separate the Model and Controller to keep the code organized and maintainable. The Model focuses only on data access and business logic, while the Controller focuses on handling requests and responses. This separation makes the application easier to test, debug, reuse, and modify without affecting other parts of the application.

## Question 4: In-Memory Data Stores

In simple applications, data is stored in a JavaScript array. What is the significant limitation of this approach compared to a real database?

**Your Answer:**

A JavaScript array stores data only in the server's memory while the application is running, so all data is lost if the server restarts or crashes. A real database stores data permanently by saving it to disk, allowing the information to persist between server restarts. In addition to persistent storage, databases support efficient querying, indexing, relationships between data, and can safely handle multiple users accessing and updating data at the same time.

## Question 5: Tracing a Request

A user visits a Task Manager app and clicks a button that sends a `PATCH /api/tasks/3` request with the body `{ "completed": true }`. The server prints a log capturing the request that includes the method, URL, request body, and date and time of the request. The database is updated and then the updated task is returned to the client `{ "id": 3, "title": "wash the car", "completed": true }`.

Trace the full path this request takes through the server. In order, describe each component of the server application involved to make the above scenario happen. Use proper technical terminology to describe each component and highlight any important data or messaging that travels between the components. 

**Your Answer:**

When the user clicks the Complete button, the client sends an HTTP PATCH request to `/api/tasks/3` with the JSON request body:

```json
{
  "completed": true
}
```

The request is received by the Express server, where it first passes through the server's middleware. The `express.json()` middleware parses the JSON request body and converts it into a JavaScript object that can be accessed through `req.body`. Next, the logging middleware runs and records the request method (`PATCH`), the URL (`/api/tasks/3`), the request body, and the date and time the request was made.

After the middleware finishes, Express passes the request to the router. The router matches the request to the `PATCH /api/tasks/:id` endpoint and forwards it to the correct controller function.

Inside the controller, the task ID is extracted from `req.params.id`, and the updated data (`completed: true`) is read from `req.body`. The controller is responsible for handling the request, validating the input if necessary, and coordinating the application's next steps. Instead of communicating with the database directly, it calls the appropriate model function and passes the task ID and updated values.

The **model** is responsible for all database interactions. It executes an SQL `UPDATE` query that updates task 3 in the database by setting the `completed` column to `true`. Once the database successfully updates the record, it returns the updated task back to the model.

The updated task is then returned from the model to the controller. The controller creates the HTTP response and sends the updated task back to the client as JSON:

```json
{
  "id": 3,
  "title": "wash the car",
  "completed": true
}
```

Finally, the client receives the response, and the frontend updates the user interface to show that the task has been marked as completed.