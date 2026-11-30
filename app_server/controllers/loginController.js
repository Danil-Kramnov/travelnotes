const index = function (req, res) {
  res.render('login', {
    title: 'Login',
    user: {},
    error: req.query.failed ? 'Incorrect email or password' : null
  });
};
module.exports = { index, };