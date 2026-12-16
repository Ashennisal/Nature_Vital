const https = require("https");
const fs = require("fs");

const html = fs.readFileSync("homepage_raw.html", "utf-8");
const cssLinks = html.match(/https:\/\/[^"'\s]+\.css[^"'\s]*/gi) || [];

console.log("Searching in CSS links:", cssLinks.length);

cssLinks.forEach((link) => {
  https.get(link, (res) => {
    let css = "";
    res.on("data", (c) => (css += c));
    res.on("end", () => {
      if (css.includes("8ecbd0b") || css.includes("Untitled-design")) {
        console.log("FOUND in CSS link:", link);
        const match = css.match(/\.elementor-element-8ecbd0b[\s\S]*?\}/gi);
        if (match) console.log("MATCH:", match);
        const bgMatches = css.match(/url\([^)]+\)/gi);
        if (bgMatches) console.log("ALL URLS:", bgMatches);
      }
    });
  });
});
