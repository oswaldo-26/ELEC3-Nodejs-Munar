// name: lee harvey oswald munar
// section: iv-bsit-b
// course: elec 3 - node.js
// activity: n6 - middleware and api testing
// date: december 6, 2026

// stores the sample student records
let students = [
    { id: 1, name: "Lee Harvey Munar", course: "BSIT", year: 4 },
    { id: 2, name: "Arwind Santos", course: "BSIT", year: 3 },
    { id: 3, name: "Pedro Penduko", course: "BSIT", year: 2 },
    { id: 4, name: "Son Chaeyoung", course: "BSIT", year: 2 }
];

// imports the built-in http module
const http = require("http");

// logs the method, url, and date/time of every request
function loggerMiddleware(req, res, next) {
    const dateTime = new Date().toLocaleString();

    console.log(`[${dateTime}] ${req.method} ${req.url}`);

    next();
}

// sets the content type for api responses
function jsonMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json");

    next();
}

// creates the server and runs middleware before handling api routes
const server = http.createServer((req, res) => {
    loggerMiddleware(req, res, () => {
        jsonMiddleware(req, res, () => {

            // handles api routes
            if (req.url === "/api/students" && req.method === "GET") {
                res.writeHead(200);
                res.end(JSON.stringify(students));
            }

            // gets one student using the provided id
            else if (req.url.startsWith("/api/students/") && req.method === "GET") {
                const id = parseInt(req.url.split("/")[3]);
                const student = students.find((student) => student.id === id);

                if (student) {
                    res.writeHead(200);
                    res.end(JSON.stringify(student));
                } else {
                    res.writeHead(404);
                    res.end(JSON.stringify({ message: "Student not found" }));
                }
            }

            // adds a new student using the request body
            else if (req.url === "/api/students" && req.method === "POST") {
                let body = "";

                req.on("data", (chunk) => {
                    body += chunk;
                });

                req.on("end", () => {
                    const newStudent = JSON.parse(body);

                    newStudent.id = students.length > 0
                        ? Math.max(...students.map((student) => student.id)) + 1
                        : 1;

                    students.push(newStudent);

                    res.writeHead(201);
                    res.end(JSON.stringify(newStudent));
                });
            }

            // updates an existing student using the provided id
            else if (req.url.startsWith("/api/students/") && req.method === "PUT") {
                const id = parseInt(req.url.split("/")[3]);
                let body = "";

                req.on("data", (chunk) => {
                    body += chunk;
                });

                req.on("end", () => {
                    const student = students.find((student) => student.id === id);

                    if (student) {
                        const updatedData = JSON.parse(body);

                        student.name = updatedData.name || student.name;
                        student.course = updatedData.course || student.course;
                        student.year = updatedData.year || student.year;

                        res.writeHead(200);
                        res.end(JSON.stringify(student));
                    } else {
                        res.writeHead(404);
                        res.end(JSON.stringify({ message: "Student not found" }));
                    }
                });
            }

            // deletes an existing student using the provided id
            else if (req.url.startsWith("/api/students/") && req.method === "DELETE") {
                const id = parseInt(req.url.split("/")[3]);
                const studentIndex = students.findIndex((student) => student.id === id);

                if (studentIndex !== -1) {
                    const deletedStudent = students.splice(studentIndex, 1)[0];

                    res.writeHead(200);
                    res.end(JSON.stringify({
                        message: "Student deleted successfully",
                        student: deletedStudent
                    }));
                } else {
                    res.writeHead(404);
                    res.end(JSON.stringify({ message: "Student not found" }));
                }
            }

            // handles unknown routes and unsupported methods
            else {
                res.writeHead(404);
                res.end(JSON.stringify({ message: "Route not found" }));
            }

        });
    });
});

// starts the server on port 3000
server.listen(3000, () => {
    console.log("Student API running at http://localhost:3000");
});

// explains the purpose of the activity
// this activity demonstrates how middleware works in a node.js api.
// it uses a custom logger middleware to record the request method,
// url, and date/time of every incoming request. it also uses a json
// middleware to set the content-type header for api responses.
// both middleware functions call next() to allow requests to continue
// to the appropriate route handlers.