const { UserCup } = require("../models");

// Which cups each user is selling.
const listings = {
  1: [1, 4, 5, 6, 10, 13, 16, 19, 22],
  2: [2, 7, 8, 11, 14, 17, 20, 23],
  3: [3, 9, 12, 15, 18, 21, 24, 25],
};

const UserCupData = Object.entries(listings).flatMap(([user_id, cups]) =>
  cups.map((cup_id) => ({ user_id, cup_id }))
);

const seedUserCup = () => UserCup.bulkCreate(UserCupData);

module.exports = seedUserCup;
