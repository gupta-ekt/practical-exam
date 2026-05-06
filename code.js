const express = require("express");
const session = require("express-session");

const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Session setup
app.use(session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } 
}));

const USER = {
    username: "admin",
    password: "1234"
};

// Authentication middleware
function isAuthenticated(req, res, next) {
    if (req.session.user) {
        next(); 
    } else {
        res.status(401).send("Unauthorized: Please login first");
    }
}

//routes

// Login route
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username === USER.username && password === USER.password) {
        req.session.user = username; // store user in session
        res.send("Login Successful");
    } else {
        res.send("Invalid Credentials");
    }
});

//  dashboard
app.get("/dashboard", isAuthenticated, (req, res) => {
    res.send(`Welcome ${req.session.user} to Dashboard`);
});

// Logout route
app.get("/logout", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.send("Error logging out");
        }
        res.send("Logged out successfully");
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running`);
});