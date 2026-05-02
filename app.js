require("dotenv").config();

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

const session = require("express-session");
const MongoStore = require("connect-mongo");

const passport = require("passport");
const LocalStrategy = require("passport-local");

const flash = require("connect-flash");

const Listing = require("./models/listing.js");
const Review = require("./models/review.js");
const User = require("./models/user.js");

const ExpressError = require("./utils/ExpressError.js");

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

// ================= ENV =================
const dbUrl = process.env.ATLASDB_URL;

if (!dbUrl) {
  console.log("❌ ATLASDB_URL missing in .env file");
  process.exit(1);
}

// ================= DB CONNECTION =================

const dns = require("dns");
dns.setServers(["1.1.1.1", "0.0.0.0"]);

mongoose.connect(dbUrl, {
  serverSelectionTimeoutMS: 5000,
  family: 4,
})
.then(() => {
  console.log("✅ MongoDB Connected!");
})
.catch((err) => {
  console.log("❌ DB Connection Error:", err.message);
});

mongoose.connection.on("connected", () => {
  console.log("🔥 Mongoose connected!");
});

mongoose.connection.on("error", (err) => {
  console.log("❌ Mongoose error:", err.message);
});

// ================= SESSION STORE =================
const store = MongoStore.create({
  mongoUrl: dbUrl,
  touchAfter: 24 * 3600,
});

// optional error check
store.on("error", (err) => {
  console.log("❌ Session Store Error:", err);
});

// ================= SESSION =================
const sessionOptions = {
  store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};

app.use(session(sessionOptions));
app.use(flash());

// ================= PASSPORT =================
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// ================= VIEW ENGINE =================
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.engine("ejs", ejsMate);

// ================= MIDDLEWARE =================
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// ================= FLASH GLOBALS =================
app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

// ================= ROUTES =================
app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);

// ================= 404 =================
app.use((req, res, next) => {
  next(new ExpressError(404, "Page Not Found!"));
});

// ================= ERROR HANDLER =================
app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Something went wrong" } = err;
  res.status(statusCode).render("error.ejs", { message });
});

// ================= SERVER =================
app.listen(8080, () => {
  console.log("🚀 Server is running on port 8080");
});