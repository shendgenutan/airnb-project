// 

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

main()
.then(async () =>{
  console.log("connected to db..");  

  // 🔴 जुना data delete
  await Listing.deleteMany({});

     initData.data = initData.data.map((obj) => ({...obj, owner : "69f20329e789140fa5195eb2"}));
  // 🟢 नवीन full data insert
  await Listing.insertMany(initData.data);

  console.log("data was initialized..!");
})
.catch((err) =>{
    console.log(err);
});