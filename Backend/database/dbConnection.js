// import mongoose from "mongoose";

// const dbConnection = () => {
//   mongoose.connect(process.env.MONGO_URI, {
//     dbName: "Restaurant",
//   })
//   .then(() => {
//     console.log("Database connected successfully");
//   })
//   .catch((err) => {
//     console.log(`Database connection failed ${err}`);
//   });
// };

// export default dbConnection;

// import mongoose from "mongoose";

// export const dbConnection = () => {
//   mongoose
//     .connect(process.env.MONGO_URI, {
//       dbName: "RESERVATIONS",
//     })
//     .then(() => {
//       console.log("Connected to database!");
//     })
//     .catch((err) => {
//       console.log(`Some error occured while connecing to database: ${err}`);
//     });
// };


import mongoose from "mongoose";

const dbConnection = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "RESERVATIONS",
    });
    console.log("Connected to database!");
  } catch (error) {
    console.log(`Database connection failed: ${error}`);
  }
};

export default dbConnection;
