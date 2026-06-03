import bcrypt from "bcryptjs";
import { MongoClient } from "mongodb";

const { MONGODB_URI, MONGODB_DB, SEED_USER_EMAIL, SEED_USER_PASSWORD } =
  process.env;

const username = process.env.SEED_USER_USERNAME || "Switchplay User";
const email = SEED_USER_EMAIL?.trim().toLowerCase();
const password = SEED_USER_PASSWORD;

if (process.env.NODE_ENV === "production") {
  throw new Error("Refusing to seed a user while NODE_ENV=production.");
}

if (!MONGODB_URI || !MONGODB_DB) {
  throw new Error("MONGODB_URI and MONGODB_DB are required.");
}

if (!email || !password) {
  throw new Error(
    "SEED_USER_EMAIL and SEED_USER_PASSWORD are required to seed a user.",
  );
}

const client = new MongoClient(MONGODB_URI);

try {
  await client.connect();
  const users = client.db(MONGODB_DB).collection("users");
  await users.createIndex({ email: 1 }, { unique: true });

  const existingUser = await users.findOne({ email });

  if (existingUser) {
    console.log(`Seed user already exists: ${email}`);
    process.exit(0);
  }

  const now = new Date();
  const passwordHash = await bcrypt.hash(password, 12);

  await users.insertOne({
    email,
    username,
    passwordHash,
    decksData: [],
    createdAt: now,
    updatedAt: now,
  });

  console.log(`Seed user created: ${email}`);
} finally {
  await client.close();
}

