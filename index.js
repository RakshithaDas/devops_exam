rogram-4
index.js
const express = require("express");
const app = express();
const PORT = 3000;
 
app.get("/", (req, res) => {
res.send("Hello from Git + Docker Integration!");
});
 
app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`);
});
 
 
