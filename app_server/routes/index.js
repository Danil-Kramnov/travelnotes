const express = require('express'); 
const router = express.Router(); 
const ctrlRegister = require('../controllers/registerController'); 
const ctrlLogin = require('../controllers/loginController'); 
const ctrlDashboard = require('../controllers/dashboardController'); 
const passport = require('passport');

const ctrlAbout = require('../controllers/aboutController');

router.get('/about', ctrlAbout.index);

// only let logged-in users through
const isLoggedIn = (req, res, next) => {
  if (req.isAuthenticated()) return next();
  res.redirect('/login');
};

router.get('/register', ctrlRegister.index); 
router.get('/login', ctrlLogin.index); 
router.get('/dashboard', isLoggedIn, ctrlDashboard.index);

router.get('/', (req, res) => res.redirect('/login'));

// passport checks email + password against the hash/salt in MongoDB
router.post('/login', passport.authenticate('local', {
  successRedirect: '/dashboard',
  failureRedirect: '/login?failed=1'
}));
router.post('/register', ctrlRegister.registerUser);

router.get('/logout', (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    res.redirect('/login');
  });
});

module.exports = router;