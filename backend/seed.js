const { MongoClient } = require("mongodb");

const URI = "mongodb://localhost:27017";
const client = new MongoClient(URI);

// You will understand this boilerplate in session 6.
// For now, your job is to fill in the seven TODOs below.

async function main() {
  await client.connect();
  const users = client.db("blog_db").collection("users");

  await users.deleteMany({});

  // TODO 1: insert a user with an embedded address object.
  await users.insertOne({
    name: "Alice Martin",
    email: "alice@example.com",
    address: {
      street: "12 Rue de Rivoli",
      city: "Paris",
      country: "France",
    },
  });

  // TODO 2: insert a user with a skills array containing at least 3 items.
  await users.insertOne({
    name: "Bob Smith",
    email: "bob@example.com",
    skills: ["JavaScript", "Node.js", "MongoDB"],
  });

  // TODO 3: use insertMany to insert at least 5 users in a single call.
  await users.insertMany([
    {
      name: "Claire Dubois",
      address: { city: "Lyon", country: "France" },
      skills: ["Python", "Django"],
    },
    {
      name: "David Laurent",
      address: { city: "Marseille", country: "France" },
    },
    {
      name: "Emma Johnson",
      address: { city: "London", country: "UK" },
      skills: ["React"],
    },
    {
      name: "Felix Müller",
      address: { city: "Berlin", country: "Germany" },
      skills: ["Go", "Docker", "Kubernetes"],
    },
    {
      name: "Giulia Rossi",
      address: { city: "Rome", country: "Italy" },
    },
  ]);

  // TODO 4: retrieve all documents and log each user's name.
  const allUsers = await users.find().toArray();
  console.log("All users:");
  allUsers.forEach((user) => console.log(" -", user.name));

  // TODO 5: use dot notation to find the user whose address.city is "Paris" and log the result.
  const parisUser = await users.findOne({ "address.city": "Paris" });
  console.log("\nUser in Paris:", parisUser);

  // TODO 6: find all users whose address.country is "France" and log their names.
  const frenchUsers = await users.find({ "address.country": "France" }).toArray();
  console.log("\nUsers in France:");
  frenchUsers.forEach((user) => console.log(" -", user.name));

  // TODO 7: find all users who have a skills field and log their names.
  const usersWithSkills = await users.find({ skills: { $exists: true } }).toArray();
  console.log("\nUsers with skills:");
  usersWithSkills.forEach((user) => console.log(" -", user.name));

  await client.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});