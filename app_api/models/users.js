// passport-local-mongoose: https://github.com/saintedlama/passport-local-mongoose
const mongoose = require('mongoose');
const passportLocalMongoose = require('passport-local-mongoose').default;

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  createdOn: { type: Date, default: Date.now }
});

// adds hash + salt fields and register/authenticate/serialize helpers
userSchema.plugin(passportLocalMongoose, { usernameField: 'email' });

mongoose.model('User', userSchema);