const { MongoClient } = require('mongodb');

const uri = 'mongodb+srv://project1:IrdH6bUF1urBQ71r@cluster0.nxctgg4.mongodb.net/?appName=Cluster0';

async function testConnection() {
  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS: 5000
  });

  try {
    console.log('Connecting to MongoDB Atlas...');
    await client.connect();
    console.log('✓ Connected successfully!');

    // Get database info
    const admin = client.db().admin();
    const dbInfo = await admin.listDatabases();
    console.log('✓ Databases available:', dbInfo.databases.map(db => db.name).join(', '));

    return true;
  } catch (error) {
    console.error('✗ Connection failed:', error.message);
    return false;
  } finally {
    await client.close();
    console.log('Connection closed.');
  }
}

testConnection()
  .then(success => {
    process.exit(success ? 0 : 1);
  })
  .catch(err => {
    console.error('Unexpected error:', err);
    process.exit(1);
  });
