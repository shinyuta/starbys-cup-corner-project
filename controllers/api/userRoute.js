const router = require('express').Router();
const { UniqueConstraintError } = require('sequelize');
const { User } = require('../../models');
const asyncHandler = require('../../middleware/asyncHandler');

// A fresh session on every login, so an old session id is worth nothing.
const startSession = (req, res, next, user) =>
  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.user_id = user.id;
    req.session.logged_in = true;
    return req.session.save((saveErr) => (saveErr ? next(saveErr) : res.json({ redirect: '/account' })));
  });

const credentials = (body) => ({
  username: String(body.username ?? '').trim(),
  password: String(body.password ?? ''),
});

router.post('/', asyncHandler(async (req, res, next) => {
  const { username, password } = credentials(req.body);
  if (!username || username.length > 30) {
    return res.status(400).json({ message: 'Use a username of 1 to 30 characters.' });
  }
  if (password.length < 8) {
    return res.status(400).json({ message: 'Use at least 8 characters for the password.' });
  }

  try {
    return startSession(req, res, next, await User.create({ username, password }));
  } catch (err) {
    if (err instanceof UniqueConstraintError) {
      return res.status(400).json({ message: 'That username is taken.' });
    }
    throw err;
  }
}));

router.post('/login', asyncHandler(async (req, res, next) => {
  const { username, password } = credentials(req.body);
  const user = await User.findOne({ where: { username } });
  if (!user || !(await user.checkPassword(password))) {
    return res.status(400).json({ message: 'Wrong username or password.' });
  }
  return startSession(req, res, next, user);
}));

router.post('/logout', (req, res, next) => {
  req.session.destroy((err) => (err ? next(err) : res.json({ redirect: '/' })));
});

module.exports = router;
