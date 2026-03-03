// ===============================
// MONGOOSE CHECKPOINT PROJECT
// ===============================

// Import required packages
const mongoose = require("mongoose");
require("dotenv").config();

// ===============================
// CONNECT TO MONGODB ATLAS
// ===============================

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ Connection error:", err));

// ===============================
// CREATE PERSON SCHEMA
// ===============================

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // Name is required
  },
  age: Number,
  favoriteFoods: [String], // Array of strings
});

// ===============================
// CREATE PERSON MODEL
// ===============================

const Person = mongoose.model("Person", personSchema);

// ===============================
// 1️⃣ CREATE AND SAVE A PERSON
// ===============================

const createAndSavePerson = () => {
  const person = new Person({
    name: "John",
    age: 25,
    favoriteFoods: ["pizza", "pasta"],
  });

  person.save((err, data) => {
    if (err) console.log(err);
    else console.log("✅ Person saved:", data);
  });
};

// ===============================
// 2️⃣ CREATE MANY PEOPLE
// ===============================

const createManyPeople = () => {
  const arrayOfPeople = [
    { name: "Mary", age: 30, favoriteFoods: ["burritos"] },
    { name: "Ahmed", age: 22, favoriteFoods: ["pizza"] },
    { name: "Mary", age: 28, favoriteFoods: ["salad"] },
  ];

  Person.create(arrayOfPeople, (err, data) => {
    if (err) console.log(err);
    else console.log("✅ Multiple people created:", data);
  });
};

// ===============================
// 3️⃣ FIND ALL PEOPLE NAMED MARY
// ===============================

const findPeopleByName = () => {
  Person.find({ name: "Mary" }, (err, data) => {
    if (err) console.log(err);
    else console.log("✅ Found people named Mary:", data);
  });
};

// ===============================
// 4️⃣ FIND ONE PERSON BY FAVORITE FOOD
// ===============================

const findOneByFood = () => {
  Person.findOne({ favoriteFoods: "pizza" }, (err, data) => {
    if (err) console.log(err);
    else console.log("✅ Found person who likes pizza:", data);
  });
};

// ===============================
// 5️⃣ CHAINED QUERY
// ===============================

const chainedQuery = () => {
  Person.find({ favoriteFoods: "burritos" })
    .sort("name")
    .limit(2)
    .select("-age")
    .exec((err, data) => {
      if (err) console.log(err);
      else console.log("✅ Chained query result:", data);
    });
};

// ===============================
// 👉 CALL FUNCTIONS HERE
// Uncomment one at a time to test
// ===============================

// createAndSavePerson();
// createManyPeople();
// findPeopleByName();
// findOneByFood();
// chainedQuery();
