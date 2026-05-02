const express = require("express");
const app = express();

app.use(express.json());

const PORT = 3000;

let urlDB = {};
let count = 1;

app.post("/shorturl", (req, res) => {
  let longUrl = req.body.longUrl;

  if (!longUrl) {
    return res.send("longUrl bhej");
  }

  let shortId = count.toString();
  count++;

  urlDB[shortId] = {
    longUrl: longUrl,
    accessCount: 0
  };

  res.send(" shortId");
});

app.get("/:id", (req, res) => {
  let id = req.params.id;

  if (!urlDB[id]) {
    return res.send("not found");
  }

  urlDB[id].accessCount++;

  res.redirect(urlDB[id].longUrl);
});

app.patch("/:id", (req, res) => {
  let id = req.params.id;

  if (!urlDB[id]) {
    return res.send("not found");
  }

  if (req.body.longUrl) {
    urlDB[id].longUrl = req.body.longUrl;
  }

  if (req.body.accessCount != null) {
    urlDB[id].accessCount = req.body.accessCount;
  }

  res.send(urlDB[id]);
});

app.listen(PORT, () => {
  console.log("server running");
});