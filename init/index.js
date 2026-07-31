const mongoose = require('mongoose');
const initData=require("./data .js");
const Listing=require("../models/listing.js");

const MONGO_URl="mongodb://127.0.0.1:27017/wanderlust";
main().then(()=>{
    console.log("connected to DB");
}).catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect(MONGO_URl);
};

const initDB=async()=>{
    await Listing.deleteMany({});
   initData.data= initData.data.map((obj)=>({...obj,owner:"6a5ef567fd1d7e5df855a011"}));
    await Listing.insertMany(initData.data);
    console.log("Database initialized with sample data");
};

initDB();