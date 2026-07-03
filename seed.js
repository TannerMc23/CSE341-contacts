const connectDB = require('./db');

const contacts = [
  {
    firstName: 'Homer',
    lastName: 'Simpson',
    email: 'homer@springfield.com',
    favoriteColor: 'Blue',
    birthday: '1983-05-12'
  },
  {
    firstName: 'Marge',
    lastName: 'Simpson',
    email: 'marge@springfield.com',
    favoriteColor: 'Green',
    birthday: '1984-03-19'
  },
  {
    firstName: 'Ned',
    lastName: 'Flanders',
    email: 'ned@springfield.com',
    favoriteColor: 'Red',
    birthday: '1980-11-02'
  }
];

const seedDB = async () => {
  const db = await connectDB();
  const result = await db.collection('contacts').insertMany(contacts);
  console.log(`Inserted ${result.insertedCount} contacts`);
  process.exit();
};

seedDB();