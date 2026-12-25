const sequelize = require('../config/connection');
const seedCups = require('./cupSeedData');
const seedLaunch = require('./launchData');
const seedUser = require('./userSeedData');
const seedUserCup = require('./UserCupData');

const seedAll = async () => {
  await sequelize.sync({ force: true });
  await seedLaunch();
  await seedCups();
  await seedUser();
  await seedUserCup();
  console.log('Database seeded');
};

seedAll()
  .catch((err) => {
    console.error('Could not seed the database:', err.message);
    process.exitCode = 1;
  })
  .finally(() => sequelize.close());
