const { MongoClient } = require('mongodb');

async function main() {
  try {
    const client = new MongoClient('mongodb://localhost:27017');
    await client.connect();
    const db = client.db('ieeevisTweets');

    // Part 1: Create users collection
    await db.collection('tweet').aggregate([
      { $group: {
          _id: "$user.id",
          user: { $first: "$user" }
      }},
      { $replaceRoot: { newRoot: "$user" } },
      { $out: "users" }
    ]).toArray();
    console.log('Users collection created!');

    // Part 2: Create tweets_only collection
    await db.collection('tweet').aggregate([
      { $addFields: { user_id: "$user.id" } },
      { $unset: "user" },
      { $out: "tweets_only" }
    ]).toArray();
    console.log('Tweets_only collection created!');

    // Verify
    const userCount = await db.collection('users').countDocuments();
    const tweetCount = await db.collection('tweets_only').countDocuments();
    console.log('Unique users:', userCount);
    console.log('Tweets only:', tweetCount);

    await client.close();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

main();