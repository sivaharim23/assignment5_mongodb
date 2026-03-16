const { MongoClient } = require('mongodb');

async function main() {
  try {
    const client = new MongoClient('mongodb://localhost:27017');
    await client.connect();
    console.log('Connected!');
    
    const db = client.db('ieeevisTweets');
    console.log('Got database!');

    const result = await db.collection('tweet').countDocuments({
      retweeted_status: { $exists: false },
      in_reply_to_status_id: null
    });

    console.log('Tweets that are not retweets or replies:', result);
    await client.close();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

main();
