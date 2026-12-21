import { MongoClient } from 'mongodb';

async function runGetStarted() {
  // Replace the uri string with your connection string
  const uri = 'mongodb+srv://arunghorse1_db_user:H6CGLg3UMRHEzLFd@cluster0.0h2tylm.mongodb.net/';
  const client = new MongoClient(uri);

  try {
    const database = client.db('ArunDB');
    const students = database.collection('students');

    // Queries for a movie that has a title value of 'Back to the Future'
    const query = { title: 'Back to the Future' };
    const studentsdata = await students.insertMany([
      { name: "Arun", age: 21 },
      { name: "Rahul", age: 22 },
      { name: "Amit", age: 20 }
    ]);
    console.log(studentsdata);
  } finally {
    await client.close();
  }
}
runGetStarted().catch(console.dir);

