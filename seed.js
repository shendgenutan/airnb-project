const mongoose = require("mongoose");
const Listing = require("./models/listing");
// const initData = require("./data.js"); // 👈 तुझा file
const initData = require("./init/data.js");
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

main()
  .then(() => console.log("DB connected"))
  .catch(err => console.log(err));

const initDB = async () => {
  await Listing.deleteMany({}); // clean

  await Listing.insertMany(initData.data); // 👈 important

  console.log("Data initialized!");
};

initDB();