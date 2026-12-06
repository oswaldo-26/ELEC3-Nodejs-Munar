# N5 – REST-style API

A simple student management API built using Node.js and the built-in HTTP module. Student records are stored in an array.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieves all students |
| GET | `/api/students/:id` | Retrieves a student by ID |
| POST | `/api/students` | Adds a new student |
| PUT | `/api/students/:id` | Updates an existing student |
| DELETE | `/api/students/:id` | Deletes a student |

## How to Run

```bash
node index.js
```

Server address: `http://localhost:3000`

## Sample JSON

```json
{
  "name": "Juan Dela Cruz",
  "course": "BSIT",
  "year": 4
}
```

Use Postman to send requests to the API endpoints.