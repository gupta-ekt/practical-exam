const express = require("express");
const session = require("express-session");

const app = express();
app.use(express.json());

// configure session
app.use(
    session({
        secret: "secretkey",
        resave: false,
        saveUninitialized: false,
        cookie: { secure: false }
    })
);

// dummy user
const user = {
    username: "ekta",
    password: "1234"   // keep as string for consistency
};

// middleware for protected route
function authMiddleware(req, res, next) {
    if (req.session.user) {
        next();
    } else {
        res.status(401).send("User not exists, login first!");
    }
}

// login api
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username === user.username && password === user.password) {
        req.session.user = username;
        res.send("Login Successful");
    } else {
        res.status(401).send("Invalid Credentials");
    }
});

// dashboard api
app.get("/dashboard", authMiddleware, (req, res) => {
    res.send(`Welcome to Dashboard, ${req.session.user}`);
});

// logout api
app.get("/logout", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).send("Error in logging out");
        }
        res.clearCookie("connect.sid");
        res.send("Logged out successfully");
    });
});

// server running
app.listen(8080, () => {
    console.log("Server started on port 8080");
});