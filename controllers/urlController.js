// controllers/urlController.js
// Contains all business logic for URL shortening, redirection, and analytics

const { nanoid } = require("nanoid");
const validUrl = require("valid-url");
const Url = require("../models/Url");

/**
 * POST /shorten
 * Accepts a long URL, generates a short ID, saves to DB, and returns the short URL.
 */
const shortenUrl = async (req, res) => {
  const { originalUrl } = req.body;
  const baseUrl = process.env.BASE_URL || `http://localhost:${process.env.PORT || 3000}`;

  // --- Validation ---
  if (!originalUrl) {
    return res.status(400).json({ error: "Please provide a URL." });
  }

  // Use valid-url to check if it's a proper web URI
  if (!validUrl.isWebUri(originalUrl)) {
    return res.status(400).json({
      error: "Invalid URL. Please include http:// or https://",
    });
  }

  try {
    // Check if this URL was already shortened — avoid duplicates
    let existing = await Url.findOne({ originalUrl });
    if (existing) {
      return res.status(200).json({
        shortUrl: `${baseUrl}/${existing.shortId}`,
        shortId: existing.shortId,
        originalUrl: existing.originalUrl,
        alreadyExists: true,
      });
    }

    // Generate a unique 6-character short ID using nanoid
    const shortId = nanoid(6);

    // Create and save the new URL document
    const newUrl = new Url({ originalUrl, shortId });
    await newUrl.save();

    return res.status(201).json({
      shortUrl: `${baseUrl}/${shortId}`,
      shortId,
      originalUrl,
      alreadyExists: false,
    });
  } catch (err) {
    console.error("Error in shortenUrl:", err.message);
    return res.status(500).json({ error: "Server error. Please try again." });
  }
};

/**
 * GET /:shortId
 * Looks up the short ID, records the visit timestamp, and redirects to the original URL.
 */
const redirectUrl = async (req, res) => {
  const { shortId } = req.params;

  try {
    const urlDoc = await Url.findOne({ shortId });

    if (!urlDoc) {
      // Return a friendly 404 HTML page
      return res.status(404).send(`
        <html>
          <body style="font-family:sans-serif;text-align:center;padding:60px;">
            <h2>404 — Short URL not found</h2>
            <p>The link <strong>${shortId}</strong> doesn't exist or has been removed.</p>
            <a href="/">← Go back home</a>
          </body>
        </html>
      `);
    }

    // Record this visit with the current timestamp
    urlDoc.visitHistory.push(new Date());
    await urlDoc.save();

    // Redirect to the original URL
    return res.redirect(urlDoc.originalUrl);
  } catch (err) {
    console.error("Error in redirectUrl:", err.message);
    return res.status(500).json({ error: "Server error during redirect." });
  }
};

/**
 * GET /analytics/:shortId
 * Returns analytics: total clicks and full visit history for a given short ID.
 */
const getAnalytics = async (req, res) => {
  const { shortId } = req.params;

  try {
    const urlDoc = await Url.findOne({ shortId });

    if (!urlDoc) {
      return res.status(404).json({ error: "Short URL not found." });
    }

    return res.status(200).json({
      shortId: urlDoc.shortId,
      originalUrl: urlDoc.originalUrl,
      totalClicks: urlDoc.visitHistory.length,
      visitHistory: urlDoc.visitHistory, // Array of Date objects
      createdAt: urlDoc.createdAt,
    });
  } catch (err) {
    console.error("Error in getAnalytics:", err.message);
    return res.status(500).json({ error: "Server error fetching analytics." });
  }
};

module.exports = { shortenUrl, redirectUrl, getAnalytics };
