const { MongoClient } = require('mongodb');

async function main() {
  try {
    const client = new MongoClient('mongodb://localhost:27017');
    await client.connect();
    const db = client.db('ieeevisTweets');

    const result = await db.collection('tweet').aggregate([
      { $group: {
          _id: "$in_reply_to_screen_name",
          tweet_count: { $sum: 1 }
      }},
      { $match: { _id: { $ne: null } }},
      { $sort: { tweet_count: -1 }},
      { $limit: 1 }
    ]).toArray();

    console.log('Person with most tweets:', result);
    await client.close();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

main();

