const router = require('express').Router();
const { Cup, Launch, User } = require('../models');
const withAuth = require('../middleware/withAuth');
const asyncHandler = require('../middleware/asyncHandler');

const seller = { model: User, attributes: ['id', 'username'], through: { attributes: [] } };
const newestFirst = [['id', 'DESC']];

const toCard = (cup) => {
  const { users, ...details } = cup.get({ plain: true });
  return { ...details, seller: users?.[0] };
};

// All cups. A search hides the ones that don't match; public/js/search.js takes over from there.
router.get('/', asyncHandler(async (req, res) => {
  const search = String(req.query.q ?? '').trim();
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const cups = (await Cup.findAll({ include: [seller], order: newestFirst })).map((row) => {
    const cup = toCard(row);
    const text = `${cup.name} ${cup.type} ${cup.seller?.username ?? ''}`.toLowerCase();
    return { ...cup, text, hidden: !words.every((word) => text.includes(word)) };
  });

  res.render('home', { cups, search, shown: cups.filter((cup) => !cup.hidden).length });
}));

router.get('/cup/:id', asyncHandler(async (req, res, next) => {
  const row = await Cup.findByPk(req.params.id, { include: [seller, Launch] });
  if (!row) return next();
  const cup = toCard(row);
  const isMine = Boolean(cup.seller) && cup.seller.id === req.session.user_id;
  return res.render('cup', { title: cup.name, cup, isMine });
}));

const renderSeller = async (res, next, id, isMe) => {
  const user = await User.findByPk(id, { attributes: ['id', 'username'] });
  if (!user) return next();
  const cups = (await user.getCups({ joinTableAttributes: [], order: newestFirst })).map(toCard);
  return res.render('user', { title: user.username, username: user.username, cups, isMe });
};

router.get('/users/:id', asyncHandler((req, res, next) =>
  renderSeller(res, next, req.params.id, Number(req.params.id) === req.session.user_id)));

router.get('/account', withAuth, asyncHandler((req, res, next) =>
  renderSeller(res, next, req.session.user_id, true)));

router.get('/sell', withAuth, (req, res) => res.render('sell', { title: 'Sell a cup' }));

router.get('/about', (req, res) => res.render('about', { title: 'About' }));
router.get('/contact', (req, res) => res.render('contact', { title: 'Contact' }));

router.get('/login', (req, res) =>
  (req.session.logged_in ? res.redirect('/account') : res.render('login', { title: 'Log in' })));
router.get('/signup', (req, res) =>
  (req.session.logged_in ? res.redirect('/account') : res.render('signup', { title: 'Sign up' })));

// Addresses the site used before.
router.get('/api/aboutRoute/about', (req, res) => res.redirect(301, '/about'));
router.get('/api/emailRoute/contact', (req, res) => res.redirect(301, '/contact'));
router.get('/api/signupRoute/signup', (req, res) => res.redirect(301, '/signup'));
router.get('/api/users/login', (req, res) => res.redirect(301, '/login'));
router.get('/users', (req, res) => res.redirect('/account'));
router.get('/userCups/:id', (req, res) => res.redirect(301, `/users/${encodeURIComponent(req.params.id)}`));

module.exports = router;
