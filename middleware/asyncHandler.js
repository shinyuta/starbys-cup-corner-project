// Express 4 doesn't notice when an async route fails, so pass the error on.
module.exports = (route) => (req, res, next) => route(req, res, next).catch(next);
