// name: lee harvey oswald munar
// section: iv-bsit-b
// course: elec 3 - node.js
// activity: n4 - basic http server
// date: december 6, 2026

// imports the built-in http module
const http = require("http");

// handles incoming requests and sends the appropriate response
function handleRequest(req, res) {
    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>Welcome!</h1><p>Name: Lee Harvey Oswald Munar</p><p>Section: IV-BSIT-B</p>");
    }

    else if (req.url === "/about") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>About Me</h1><p>I am a BSIT student learning Node.js and web development.</p>");
    }

    else if (req.url === "/contact") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>Contact</h1><p>Email: leeharveyoswaldmunar@gmail.com</p>");
    }

    else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 - Page not found</h1>");
    }
}

// creates the server and listens for incoming requests
const server = http.createServer(handleRequest);

server.listen(8000, () => {
    console.log("Server running at http://localhost:8000");
});


// this activity demonstrates how to create a basic http server using
// node.js and its built-in http module. it handles incoming requests
// and provides different responses for the home, about, and contact routes.
// it also handles unknown routes by returning a 404 error response.
// the server uses port 8000 and sends the appropriate status codes
// and content-type headers for each response.