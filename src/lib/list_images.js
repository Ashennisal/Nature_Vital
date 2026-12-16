const fs = require("fs");

const html = fs.readFileSync("homepage_raw.html", "utf-8");

const imgMatches = html.match(/https:\/\/[^"'\s]+\.(?:png|jpg|jpeg|webp)/gi) || [];
const uniqueImages = Array.from(new Set(imgMatches));

console.log("Found", uniqueImages.length, "images on homepage:");
uniqueImages.forEach((img) => console.log(img));
