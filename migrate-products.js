const productcsv = require("./csv/products.csv");
const fs = require("fs");
const csv = require("csv-parser");

const migrateProducts = () => {
  fs.createReadStream(
    "/Users/aksh/Documents/projects/my-medusa-store/csv/products.csv"
  )
    .pipe(csv())
    .on("data", (row) => {
      console.log(row); // each row as an object
    })
    .on("end", () => {
      console.log("CSV file successfully processed");
    });
};
migrateProducts();
