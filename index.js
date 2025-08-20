require("dotenv").config(); // Load .env
const { MongoClient, ObjectId } = require("mongodb");

console.log("MONGODB_URI =", process.env.MONGODB_URI); // check if loaded

const client = new MongoClient(process.env.MONGODB_URI);

async function run() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");

    // Use new DB & collection
    const db = client.db("webdevelopmentDB");
    const users = db.collection("sivaarunya");

    // Clear old docs (optional)
    await users.deleteMany({});

    // Insert sample documents
    await users.insertMany([
      {
        _id: new ObjectId("68a56775815caced6cacb8c2"),
        name: "Siva Soundarya",
        email: "sivaarunya2005@gmail.com",
        role: "alumini",
        skill: ["C", "C++"],
        age: 26,
        department: "CSE",
        mark: 86,
      },
      {
        _id: new ObjectId("68a568c3815caced6cacb8c5"),
        name: "Siva Arunya",
        email: "sivaarunya2005@gmail.com",
        role: "teacher",
        skill: "java",
        age: 20,
        department: "IT",
        mark: 96,
      },
      {
        _id: new ObjectId("68a568c3815caced6cacb8c6"),
        name: "Nanthini",
        email: "nanthini2006@gmail.com",
        role: "student",
        skill: "python",
        age: 19,
        department: "AI&DS",
        mark: 90,
      },
      {
        _id: new ObjectId("68a568c3815caced6cacb8c7"),
        name: "Soni",
        email: "sonia2005@gmail.com",
        role: "admin",
        skill: ["HTML", "CSS"],
        age: 19,
        department: "MECH",
        mark: 95,
      },
    ]);

    // Fetch and display
    const allUsers = await users.find().toArray();
    console.log("Users:", allUsers);
  } catch (err) {
    console.error("❌ Error:", err);
  } finally {
    await client.close();
  }
}

run();
