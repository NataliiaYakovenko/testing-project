const http = require("http");
const express = require("express");

const PORT = process.env.NODE_ENV ?? 5000;
const app = express();

app.get("/", (req, res, next) => {
  res.status(200).send("OK");
});
app.get("/users/:id", (req, res, next) => {
  res.status(200).send({name:'Test'});
});

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`);
});

module.exports = app;
