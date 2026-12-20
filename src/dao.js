import mongoose from "mongoose";

async function main() {
  await mongoose.connect(`mongodb://127.0.0.1:27017/node`);

  console.log('Database Connected Successfully');
  // await mongoose.disconnect();
  // console.log('Database Disconnected');
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});

export { mongoose as mdb};