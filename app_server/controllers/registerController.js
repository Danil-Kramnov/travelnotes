const mongoose = require('mongoose');
const User = mongoose.model('User');

const index = function (req, res) {
  const user = {
    name: 'test',
    email: 'test@example.com',
  };

  res.render('register', { title: 'Register', user });
}; 

// create the user; passport-local-mongoose hashes + salts the password
const registerUser = (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.render('register', {
      title: 'Register',
      user: { name, email },
      error: 'All fields are required'
    });
  }
  
  if (password !== req.body.confirmPassword) {
    return res.render('register', {
      title: 'Register',
      user: { name, email },
      error: 'Passwords do not match'
    });
  }

  User.register(new User({ name, email }), password)
    .then(() => res.redirect('/login'))
    .catch(err => {
      const message = err.name === 'UserExistsError'
        ? 'That email is already registered'
        : 'Could not register, please try again';
      res.render('register', { title: 'Register', user: { name, email }, error: message });
    });
};
module.exports = { index, registerUser };