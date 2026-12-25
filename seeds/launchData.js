const { Launch } = require("../models");

const launchData = [
  {
    name: "summerSips",
    launchDate: "2023-06-27",
  },
  {
    name: "summerVibes",
    launchDate: "2023-07-17",
  },
  {
    name: "halloween",
    launchDate: "2023-09-12",
  },
];

const seedLaunches = () => Launch.bulkCreate(launchData);

module.exports = seedLaunches;
