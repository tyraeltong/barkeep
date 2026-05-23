const express = require("express");
const cors = require("cors");
const path = require("path");
const placesRouter = require("./routes/places");

function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use("/api/places", placesRouter);

  if (process.env.NODE_ENV === "production") {
    const dist = path.join(__dirname, "../client/dist");
    app.use(express.static(dist));
    app.get("*", (_req, res) => res.sendFile(path.join(dist, "index.html")));
  }

  return app;
}

module.exports = createApp;
