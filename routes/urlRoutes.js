// routes/urlRoutes.js
// Defines all URL-related API routes and maps them to controller functions

const express = require("express");
const router = express.Router();

const {
  shortenUrl,
  redirectUrl,
  getAnalytics,
} = require("../controllers/urlController");

// POST /shorten  →  Shorten a new URL
router.post("/shorten", shortenUrl);

// GET /analytics/:shortId  →  Get click analytics for a short URL
// NOTE: This must be defined BEFORE /:shortId to avoid route conflicts
router.get("/analytics/:shortId", getAnalytics);

// GET /:shortId  →  Redirect to the original URL
router.get("/:shortId", redirectUrl);

module.exports = router;
