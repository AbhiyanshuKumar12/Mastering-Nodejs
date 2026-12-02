const http = require("http");
const fs = require("fs");
const url = require("url");

const myServer = http.createServer((req, res) => {
  // Ignore the browser's automatic favicon request
  if (req.url === "/favicon.ico") return res.end();

  // Log every request with a timestamp
  const log = `${Date.now()}: ${req.url} New Req Received\n`;

  // true => parse the query string into an object (myUrl.query)
  const myUrl = url.parse(req.url, true);
  console.log(myUrl);

  fs.appendFile("log.txt", log, (err, data) => {
    switch (myUrl.pathname) {
      case "/":
        res.end("HomePage");
        break;

      case "/about":
        // e.g. /about?myname=Abhiyanshu
        const username = myUrl.query.myname;
        res.end(`Hi, ${username}`);
        break;

      case "/search":
        // e.g. /search?search_query=nodejs
        const search = myUrl.query.search_query;
        res.end("Here are your results for " + search);
        break;

      default:
        res.end("404 Not Found");
    }
  });
});

myServer.listen(8000, () => console.log("Server Started on port 8000"));