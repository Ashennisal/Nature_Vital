const fs = require("fs");

const html = fs.readFileSync("about_us_raw.html", "utf-8");

console.log("--- ABOUT US PAGE INSPECTION ---");

// Headings
const headings = html.match(/<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>/gi) || [];
console.log("\nHEADINGS:");
headings.forEach((h) => {
  console.log(" - ", h.replace(/<[^>]+>/g, "").trim().replace(/\s+/g, " "));
});

// Text Blocks
console.log("\nTEXT BLOCKS IN ORDER:");
const textMatches = html.match(/<(h[1-6]|p|li)[^>]*>([\s\S]*?)<\/\1>/gi) || [];
textMatches.forEach((t) => {
  const clean = t.replace(/<[^>]+>/g, "").trim().replace(/\s+/g, " ");
  if (clean && clean.length > 5 && !clean.includes("function(") && !clean.includes("var ")) {
    console.log("TEXT:", clean);
  }
});

// Images
console.log("\nIMAGES FOUND:");
const imgMatches = html.match(/https:\/\/[^"'\s]+\.(?:png|jpg|jpeg|webp)/gi) || [];
const uniqueImages = Array.from(new Set(imgMatches));
uniqueImages.forEach((img) => console.log(" - ", img));
