const { MongoClient } = require('mongodb');

async function main() {
  try {
    const client = new MongoClient('mongodb://localhost:27017');
    await client.connect();
    const db = client.db('ieeevisTweets');

    const result = await db.collection('tweet').aggregate([
      { $group: {
          _id: "$user.screen_name",
          avg_retweets: { $avg: "$retweet_count" },
          tweet_count: { $sum: 1 }
      }},
      { $match: { tweet_count: { $gt: 3 } }},
      { $sort: { avg_retweets: -1 }},
      { $limit: 10 }
    ]).toArray();

    console.log('Top 10 by average retweets:', result);
    await client.close();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

main();