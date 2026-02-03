console.log("server.js is executing"); // confirm the file is running

require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;

// Serve static files from public folder
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/views/index.html');
});

// Add routes for about and project pages
app.get('/about', (req, res) => {
    res.sendFile(__dirname + '/views/about.html');
});

app.get('/project', (req, res) => {
    res.sendFile(__dirname + '/views/project.html');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});