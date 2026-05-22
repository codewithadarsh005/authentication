const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/nayaapp");

const userSchema = new mongoose.Schema({
  username: {
    type: String, 
    required: true,
    unique: true
  },
  password: {
    type: String
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  // passport-local-mongoose hash store karta hai,
  // manually password field rakhna optional/avoid karte hain
  fullName: {
    type: String,
    required: true
  },

  dp: {
    type: String
  },

  posts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Post"
  }]
});

userSchema.plugin(passportLocalMongoose.default);

module.exports = mongoose.model("User", userSchema);