const { MongoClient } = require('mongodb');

const uri = "mongodb://localhost:27017/";

const client = new MongoClient(uri)

async function run() {
    try {
        //Connecting the database
        await client.connect();
        const db = client.db('employeeDetails');
        const collection = db.collection('employees'); //collection = sub data set
        console.log('connected');
        //Find the first document in the collection
        const first = await collection.findOne();
        console.log(first);
    } finally {
        // Closing the database
        await client.close;
    }

}
run();