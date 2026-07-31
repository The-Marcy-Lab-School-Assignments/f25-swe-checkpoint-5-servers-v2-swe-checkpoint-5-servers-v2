# Short Response Questions

Answer each of these questions completely but concisely. Use the proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or Google but do NOT copy and paste definitions or explanations verbatim.

You can earn up to 3 points for each response's technical content and up to 3 points for writing quality. This assignment has 5 questions and is worth 18 points.

Before submitting your responses, use a spell checker / AI to ensure that you have no grammar or spelling mistakes.

## Question 1: REST API Design

One of these endpoints follows the REST conventions while the other does not. First, identify them correctly. Then explain what REST stands for and provide at least 3 qualities that make an endpoint "RESTful".

1. `GET /api/movies/:id/reviews`
2. `GET /movies/writeReview`

**Your Answer:**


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


## Question 3: MVC Architecture

What is the Model-View-Controller (MVC) architecture? Describe the responsibility of each layer. In an Express server, give a concrete example of logic that belongs in the **Model** and logic that belongs in the **Controller**, and explain why we separate them.

**Your Answer:**


## Question 4: In-Memory Data Stores

In simple applications, data is stored in a JavaScript array. What is the significant limitation of this approach compared to a real database?

**Your Answer:**


## Question 5: Tracing a Request

A user visits a Task Manager app and clicks a button that sends a `PATCH /api/tasks/3` request with the body `{ "completed": true }`. The server prints a log capturing the request that includes the method, URL, request body, and date and time of the request. The database is updated and then the updated task is returned to the client `{ "id": 3, "title": "wash the car", "completed": true }`.

Trace the full path this request takes through the server. In order, describe each component of the server application involved to make the above scenario happen. Use proper technical terminology to describe each component and highlight any important data or messaging that travels between the components. 

**Your Answer:**
