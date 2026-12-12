const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;

http
  .createServer((request, response) => {
    const requestPath = request.url === "/" ? "index.html" : request.url.slice(1);
    const filePath = path.join(root, requestPath);

    fs.readFile(filePath, (error, content) => {
      if (error) {
        response.writeHead(404);
        response.end("Not found");
        return;
      }

      const extension = path.extname(filePath);
      const contentType =
        extension === ".css"
          ? "text/css"
          : extension === ".js"
            ? "text/javascript"
            : extension === ".pdf"
              ? "application/pdf"
              : "text/html";

      response.setHeader("Content-Type", contentType);
      response.end(content);
    });
  })
  .listen(4173, "127.0.0.1", () => {
    console.log("Portfolio running at http://127.0.0.1:4173");
  });
