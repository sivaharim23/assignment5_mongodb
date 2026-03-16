const { MongoClient } = require('mongodb');

async function main() {
  try {
    const client = new MongoClient('mongodb://localhost:27017');
    await client.connect();
    const db = client.db('ieeevisTweets');

    const result = await db.collection('tweet').aggregate([
      { $group: {
          _id: "$user.screen_name",
          followers: { $max: "$user.followers_count" }
      }},
      { $sort: { followers: -1 }},
      { $limit: 10 }
    ]).toArray();

    console.log('Top 10 screen_names by followers:', result);
    await client.close();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

main();