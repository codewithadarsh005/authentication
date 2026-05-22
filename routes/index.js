var express = require("express");
var router = express.Router();

const userModel = require("./users");
const postModel = require("./posts");

const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;

// IMPORTANT: yahi correct hai
passport.use(new LocalStrategy(userModel.authenticate()));

router.get("/", function(req, res) {
  res.render("index", { title: "Express" });
});

router.get('/login', function(req, res, next){
  res.render("login");
});

router.get("/profile", isLoggedIn, function(req, res, next) {
  res.render("profile");
});
 
router.post("/register", function(req, res) {

  const userData = new userModel({
    username: req.body.username,
    email: req.body.email,
    fullName: req.body.fullName
  });

  userModel.register(userData, req.body.password)
    .then(function() {

      passport.authenticate("local")(req, res, function() {
        res.redirect("/profile");
      });

    })
    .catch(function(err){
      console.log(err);
      res.send(err.message);
    });

});

router.post("/login",
  passport.authenticate("local", {
    successRedirect: "/profile",
    failureRedirect: "/"
  })
);

router.get("/logout", function(req, res, next) {

  req.logout(function(err){
    if(err){
      return next(err);
    }

    res.redirect("/");
  });

});

function isLoggedIn(req, res, next){
  if(req.isAuthenticated()){
    return next();
  }

  res.redirect("/");
}

module.exports = router;

