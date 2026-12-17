const http = require("node:http");
const build = require("./build.cjs");
const files = build();
const types = {
  html: "text/html",
  js: "text/javascript",
  css: "text/css",
  txt: "text/plain",
  json: "application/json",
  jpg: "image/jpeg",
  xml: "application/xml",
};
const server = http.createServer((req, res) => {
  if (!["GET", "HEAD"].includes(req.method)) {
    res.writeHead(405, { Allow: "GET, HEAD" });
    res.end();
    return;
  }
  const path = req.url.split("?")[0];
  if (files.has(path + "/index.html")) {
    res.writeHead(301, { Location: path + "/" + req.url.slice(path.length) });
    res.end();
    return;
  }
  const key = path.endsWith("/") ? path + "index.html" : path;
  const exists = files.has(key);
  res.writeHead(exists ? 200 : 404, {
    "Content-Type":
      (types[key.split(".").pop()] || "text/html") +
      (key.endsWith(".jpg") ? "" : "; charset=utf-8"),
    "Cache-Control": "no-store",
    "X-Robots-Tag": "noindex, nofollow",
  });
  res.end(files.get(key) ?? files.get("/404.html"));
});
if (require.main === module) {
  server.listen(Number(process.env.PORT || 4173), "127.0.0.1", () =>
    console.log("Wolan preview: http://127.0.0.1:" + server.address().port),
  );
}
module.exports = server;
