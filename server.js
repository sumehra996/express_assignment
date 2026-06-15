const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use((req, res, next) => {
    console.log("Request Received");
    next();
});

// Controller Function
const getUser = (req, res) => {
    res.json({
        name: "John Doe",
        role: "Student"
    });
};

// Route 1: Home Route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to Express Server"
    });
});

// Route 2: User Route
app.get("/user", getUser);

// Route 4: Login Route (Cookie)
app.get("/login", (req, res) => {
    res.cookie("user", "john");
    res.send("Cookie has been set");
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});