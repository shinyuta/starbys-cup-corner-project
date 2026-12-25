const { User } = require("../models");

// dummy user data grabbed from class work
const userData = [
  {
    username: "Sal",
    password: 'sal@hotmail.com',
   
  },
  {
    username: "Lernantino",
    password: 'password1234'
  },
  {
    username: "Amiko",
    password: 'password1234'
  },
];



// One at a time: create() hashes each password, and the order sets the ids UserCupData uses.
const seedUsers = async () => {
  for (const user of userData) {
    await User.create(user);
  }
};

module.exports = seedUsers;