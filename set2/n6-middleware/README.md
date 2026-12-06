# N6 – Middleware and API Testing

A student management API built using Node.js and the built-in HTTP module. This activity demonstrates custom logger middleware and JSON middleware.

## Middleware

- **Logger Middleware:** Logs the HTTP method, requested URL, and date/time of every incoming request.
- **JSON Middleware:** Sets the Content-Type header to application/json for API responses.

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

## Testing

All five API endpoints were tested using Postman. Screenshots of the API responses and terminal logger output are included in the `screenshots` folder.

## Written Answers

See `N6_answers.docx` for the explanation of middleware and its role in the request-response cycle.