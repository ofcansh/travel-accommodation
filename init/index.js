const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js"); // Assuming init.js is inside a 'seeds' folder

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log(" Connected to DB");
  })
  .catch((err) => {
    console.error(" DB Connection Error:", err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  try {
    // Clear existing data
    await Listing.deleteMany({});

    // Convert image object { filename, url } → url string
    const formattedData = initData.data.map(item => ({
      ...item,
      image: item.image.url  //  FIX: Only keep the URL
    }));

    await Listing.insertMany(formattedData);
    console.log("Data was initialized successfully");
  } catch (err) {
    console.error("Error during initialization:", err);
  } finally {
    mongoose.connection.close();
  }
};

initDB();
