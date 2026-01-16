// Import http function from http/node
import http from "http";

let PORT = 3000 || 3001;

// Create server method, and listen for possible requests
http
  .createServer((req, res) => {
    // Logging request
    console.log(`${req.method} - ${req.url}`);

    let currentURL = req.url;

    res.statusCode = 200;
    res.setHeader("Content-Type", "text/html");

    switch (currentURL) {
      case "/":
        res.write("Hello, World!");
        break;
      case "/about":
        res.write("About Data");
        break;
      case "/test":
        res.write("Test data");
        break;
      default:
        res.statusCode = 404;
        res.write("404 Not Found");
        break;
    }

    res.end();
  })
  .listen(PORT, () => {
    console.log(`Server Running on PORT: ${PORT}`);
  });
