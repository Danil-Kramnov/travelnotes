const index = (req, res) => {
  res.render('about', { title: 'About' });
};

module.exports = { index };