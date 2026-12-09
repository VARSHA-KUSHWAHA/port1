// import mongoose from "mongoose";

// const MONGODB_URI = process.env.MONGODB_URI;
// // const url = "mongodb://127.0.0.1:27017/Realstate";
// if (!MONGODB_URI) {
//     throw new Error("Please add MONGODB_URI in .env.local");
// }

// let cached = global.mongoose;

// if (!cached) {
//     cached = global.mongoose = {
//         conn: null,
//         promise: null,
//     };
// }

// async function connectDB() {
//     if (cached.conn) {
//         return cached.conn;
//     }

//     if (!cached.promise) {
//         cached.promise = mongoose.connect(MONGODB_URI);
//     }

//     cached.conn = await cached.promise;

//     return cached.conn;
// }

// export default connectDB;


import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;
console.log("URI prefix:", JSON.stringify(MONGODB_URI?.slice(0, 20)));
console.log("URI length:", MONGODB_URI?.length);
if (!MONGODB_URI) {
  throw new Error("MONGODB_URI is missing");
}
console.log("MongoDB URI exists:", !!process.env.MONGODB_URI);
console.log(
  "MongoDB URI starts correctly:",
  process.env.MONGODB_URI?.startsWith("mongodb://") ||
  process.env.MONGODB_URI?.startsWith("mongodb+srv://")
);
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = {
    conn: null,
    promise: null,
  };
}

async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI);
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}

export default connectDB;