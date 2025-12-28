require('dotenv').config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const cookieParser = require("cookie-parser");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require('./model/OrdersModel');
const User = require("./model/UserModel"); // Ensure you created this file!

const PORT = process.env.PORT || 3000;
const URI = process.env.MONGO_URL;

const app = express();

// 1. Updated CORS to allow Cookies (Credentials) from Frontend
app.use(cors({
origin: ["http://localhost:5173", "http://localhost:5174"],
  credentials: true,
}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

// 2. Session Configuration
app.use(session({
  secret: process.env.SESSION_SECRET || "your_secret_key",
  resave: false,
  saveUninitialized: false,
  cookie: { 
    maxAge: 24 * 60 * 60 * 1000, // 1 day
    secure: false // Set true if using HTTPS
  }
}));

// 3. Passport Initialization
app.use(passport.initialize());
app.use(passport.session());

// Configure Passport to use the User Model
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// --- AUTHENTICATION ROUTES ---

// Signup Route
app.post("/signup", async (req, res) => {
  try {
    const { email, username, password } = req.body;
    const user = new User({ email, username });
    const registeredUser = await User.register(user, password);
    
    // Auto-login after successful signup
    req.login(registeredUser, (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Signup successful", user: registeredUser });
    });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Login Route
app.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.status(400).json({ message: "Invalid username or password" });
    
    req.login(user, (err) => {
      if (err) return next(err);
      return res.json({ message: "Login successful", user });
    });
  })(req, res, next);
});

// Logout Route
app.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.json({ message: "Logged out successfully" });
  });
});

// Check User Status Route (Optional, for frontend checks)
app.get("/user", (req, res) => {
    if (req.isAuthenticated()) {
        res.json({ user: req.user });
    } else {
        res.status(401).json({ message: "Not authenticated" });
    }
});

// --- DATA ROUTES ---

app.get('/allHoldings', async (req, res) => {
    let allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
});

app.get('/allPositions', async (req, res) => {
    let allPositions = await PositionsModel.find({});
    res.json(allPositions);
});

app.post('/newOrder', async (req, res) => {
    // Implement Holdings update logic here if you want it (as discussed previously)
    let newOrder = new OrdersModel({
        name: req.body.name,
        qty: req.body.qty,
        price: req.body.price,
        mode: req.body.mode,
    });
    await newOrder.save();
    res.send("Order saved!");
});

// Start Server
app.listen(PORT, () => {
    console.log("App started on port " + PORT);
    mongoose.connect(URI)
        .then(() => console.log("MongoDB connected successfully!"))
        .catch((err) => console.log("MongoDB connection error:", err));
});