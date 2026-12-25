const path = require('path');
const express = require('express');
const session = require('express-session');
const exphbs = require('express-handlebars');
const SequelizeStore = require('connect-session-sequelize')(session.Store);

const sequelize = require('./config/connection');
const routes = require('./controllers');
const helpers = require('./middleware/helpers');

const app = express();
const PORT = process.env.PORT || 3001;

// Anyone who knows the secret can forge a login, so production must set its own.
if (process.env.NODE_ENV === 'production' && !process.env.SESSION_SECRET) {
  throw new Error('Set SESSION_SECRET before starting in production.');
}

// Hosts like Heroku handle https in front of the app.
app.set('trust proxy', 1);

const hbs = exphbs.create({ helpers });

app.engine('handlebars', hbs.engine);
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: process.env.SESSION_SECRET || 'local-development-only',
  cookie: { sameSite: 'lax', secure: 'auto' },
  resave: false,
  saveUninitialized: false,
  store: new SequelizeStore({
    db: sequelize,
  }),
}));

// Every page's menu needs to know who is logged in.
app.use((req, res, next) => {
  res.locals.logged_in = req.session.logged_in;
  res.locals.path = req.path;
  next();
});

app.use(routes);

app.use((req, res) => {
  res.status(404).render('error', { title: 'Page not found', code: 404, message: 'Page not found' });
});

// Express knows this is the error handler by its four arguments.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  const message = 'Something went wrong';
  if (req.originalUrl.startsWith('/api/')) return res.status(err.status || 500).json({ message: `${message}. Try again.` });
  return res.status(err.status || 500).render('error', { title: message, code: err.status || 500, message });
});

sequelize.sync({ force: false })
  .then(() => app.listen(PORT, () => console.log(`Now listening at http://localhost:${PORT}`)))
  .catch((err) => {
    console.error('Could not start:', err.message);
    process.exit(1);
  });
