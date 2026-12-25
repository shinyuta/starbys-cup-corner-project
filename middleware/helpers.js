module.exports = {
  // Launch dates have no time, so read them in UTC or they can slip a day.
  format_date: (date) =>
    new Date(date).toLocaleDateString('en-US', { dateStyle: 'medium', timeZone: 'UTC' }),
  eq: (a, b) => a === b,
};
