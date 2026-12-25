// Pages send visitors to log in; API calls get an error their form can show.
function withAuth(req, res, next) {
  if (req.session.logged_in) return next();
  if (req.originalUrl.startsWith('/api/')) {
    return res.status(401).json({ message: 'Log in first.' });
  }
  return res.redirect('/login');
}

module.exports = withAuth;
