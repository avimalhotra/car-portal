import {MongoClient} from "mongodb";

// const url=process.env.MDB_URL;
// const url='mongodb://localhost:27017';
const url='mongodb+srv://admin:tech2012@avi.j3vc0.mongodb.net/';

const client=new MongoClient(url);

const dbName="demo";

async function main() {
     await client.connect();
     console.log('Connected successfully to server');

     const db = client.db(dbName);
     const collection = db.collection('cars');

     // const insertResult = await collection.insertOne({name:"temp",type:"suv",price:12345678});
     // console.log('Inserted documents =>', insertResult);

     // const findCars = await collection.find({type:"suv"}).toArray();
     // console.log( findCars);

     return 'done.';
}

main().
     then(console.log)
     .catch(console.error)
     .finally(() => client.close());