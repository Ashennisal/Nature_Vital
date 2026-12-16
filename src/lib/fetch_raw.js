const https = require("https");
const fs = require("fs");

https.get("https://www.naturevitalcenter.com/", (res) => {
  let html = "";
  res.on("data", (c) => (html += c));
  res.on("end", () => {
    fs.writeFileSync("scratch/homepage_raw.html", html);
    console.log("HTML length:", html.length);
    
    // Find all elementor sections or main sections
    const sections = html.match(/<section[^>]*>[\s\S]*?<\/section>/gi) || [];
    console.log("Found sections:", sections.length);
  });
});
