// models/Url.js
// Defines the MongoDB schema and model for storing URLs

const mongoose = require("mongoose");

/**
 * URL Schema
 * Stores the original URL, its short ID, visit history, and creation date.
 */
const urlSchema = new mongoose.Schema({
  // The original long URL provided by the user
  originalUrl: {
    type: String,
    required: true,
    trim: true,
  },

  // The unique short identifier (e.g., "aB3xZ9")
  shortId: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },

  // Array of ISO timestamps — one entry per visit
  visitHistory: {
    type: [Date],
    default: [],
  },

  // Auto-set when the document is created
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Virtual field: total number of visits (derived from visitHistory length)
urlSchema.virtual("totalClicks").get(function () {
  return this.visitHistory.length;
});

// Ensure virtuals are included when converting to JSON (e.g., in API responses)
urlSchema.set("toJSON", { virtuals: true });

module.exports = mongoose.model("Url", urlSchema);
