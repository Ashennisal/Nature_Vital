const fs = require("fs");

const html = fs.readFileSync("homepage_raw.html", "utf-8");

const idx = html.indexOf("These sacred words are the foundation");
if (idx !== -1) {
  console.log("Found text at index", idx);
  // Get 3000 chars before and after
  const snippet = html.substring(Math.max(0, idx - 2000), Math.min(html.length, idx + 2000));
  console.log("\n--- SNIPPET SURROUNDING QUOTE & DOCTOR IMAGE ---\n");
  console.log(snippet);
} else {
  console.log("Text not found!");
}
