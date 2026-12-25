const Cup = require('./Cup');
const User = require('./User');
const Launch = require('./Launch');
const UserCup = require('./UserCup');

Cup.belongsTo(Launch, { foreignKey: 'launch' });

User.belongsToMany(Cup, { through: UserCup, foreignKey: 'user_id', otherKey: 'cup_id' });
Cup.belongsToMany(User, { through: UserCup, foreignKey: 'cup_id', otherKey: 'user_id' });

module.exports = {Cup, User, Launch, UserCup};
