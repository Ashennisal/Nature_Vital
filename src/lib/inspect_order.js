const fs = require("fs");

const html = fs.readFileSync("homepage_raw.html", "utf-8");

// Parse all widget headings, classes, images, texts in order
const lines = html.split("\n");
console.log("Analyzing sections in order of appearance:\n");

// Look for Elementor containers / sections
const elementorElements = html.match(/class="[^"]*elementor-element[^"]*"[^>]*>[\s\S]*?(?=<div class="[^"]*elementor-element|$)/g) || [];

// Look for text blocks
const textMatches = html.match(/<(h[1-6]|p)[^>]*>([\s\S]*?)<\/\1>/gi) || [];
textMatches.forEach((t) => {
  const clean = t.replace(/<[^>]+>/g, "").trim().replace(/\s+/g, " ");
  if (clean && clean.length > 3 && !clean.includes("var ") && !clean.includes("function(")) {
    console.log("TEXT:", clean.substring(0, 120));
  }
});
