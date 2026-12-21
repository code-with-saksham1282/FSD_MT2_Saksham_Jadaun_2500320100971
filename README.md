# Student Record Management REST API

A RESTful API built with **Node.js**, **Express.js**, and **MongoDB (Mongoose)** for managing student records.

## Student Details

Name: Saksham Jadaun | Roll No: 2500320100971 | Branch: CSE | Section: 31 | Assessment: FSD Workshop-1 MT-2 (Set A)

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm
- [MongoDB](https://www.mongodb.com/) running locally on port `27017`

## Project Structure

```text
.
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Ensure your local MongoDB server is running on `127.0.0.1:27017`.

3. Start the Express server:
   ```bash
   node server.js
   ```
   Or using the npm start script:
   ```bash
   npm start
   ```

   The server connects to MongoDB first and starts listening on `http://localhost:3000` only after a successful database connection.

## MongoDB Connection Details

- **Connection URI:** `mongodb://127.0.0.1:27017/studentDB`
- **Database Name:** `studentDB`
- **Collection Name:** `students` (mapped automatically from the `Student` Mongoose model)

### Student Schema

| Field    | Type   | Required |
| -------- | ------ | -------- |
| `name`   | String | Yes      |
| `age`    | Number | Yes      |
| `course` | String | Yes      |
| `branch` | String | Yes      |

## API Endpoints

Base URL: `http://localhost:3000`

### 1. Create a Student — `POST /students`

Creates and saves a new student document in the `students` collection.

- **Request Body (`application/json`):**
  ```json
  {
    "name": "Saksham Jadaun",
    "age": 20,
    "course": "B.Tech",
    "branch": "CSE"
  }
  ```
- **Responses:**
  - `201 Created`: Returns the newly created student document.
  - `400 Bad Request`: Missing required fields, invalid data types, or malformed JSON payload.
  - `500 Internal Server Error`: Unexpected server/database error.

### 2. Get All Students — `GET /students`

Retrieves all student documents using `Student.find()`.

- **Request Body:** None
- **Responses:**
  - `200 OK`: Returns a JSON array of all student documents.
  - `500 Internal Server Error`: Unexpected server/database error.

### 3. Update a Student by ID — `PUT /students/:id`

Updates an existing student document using `Student.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true, runValidators: true })`.

- **Path Parameter:** `id` — MongoDB ObjectId of the student.
- **Request Body (`application/json`):** (full or partial update)
  ```json
  {
    "age": 21,
    "course": "B.Tech",
    "branch": "CSE"
  }
  ```
- **Responses:**
  - `200 OK`: Returns the updated student document.
  - `400 Bad Request`: Validation error, invalid field type, or malformed JSON payload.
  - `404 Not Found`: Invalid ID format or no student exists with the given ID.
  - `500 Internal Server Error`: Unexpected server/database error.

### 4. Delete a Student by ID — `DELETE /students/:id`

Deletes a student document using `Student.findByIdAndDelete(req.params.id)`.

- **Path Parameter:** `id` — MongoDB ObjectId of the student.
- **Request Body:** None
- **Responses:**
  - `200 OK`: Returns a JSON success message along with the deleted student document.
    ```json
    {
      "message": "Student deleted successfully",
      "student": {
        "_id": "665f1a2b3c4d5e6f7a8b9c0d",
        "name": "Saksham Jadaun",
        "age": 21,
        "course": "B.Tech",
        "branch": "CSE",
        "__v": 0
      }
    }
    ```
  - `404 Not Found`: Invalid ID format or no student exists with the given ID.
  - `500 Internal Server Error`: Unexpected server/database error.
