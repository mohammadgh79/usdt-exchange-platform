import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "../src/models/user.model.js";

dotenv.config();

const ADMIN_PERMISSIONS = [
  "transaction-limits:read",
  "transaction-limits:update",
  "analytics:read",
];

async function setAdmin(): Promise<void> {
  const mongoUri = process.env.MONGODB_URI;
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

  if (!mongoUri) {
    throw new Error("MONGODB_URI is missing from .env");
  }

  if (!adminEmail) {
    throw new Error("ADMIN_EMAIL is missing");
  }

  if (process.env.CONFIRM_ADMIN_SETUP !== "YES") {
    console.log("Admin setup cancelled.");
    console.log("Set CONFIRM_ADMIN_SETUP=YES to execute.");
    return;
  }

  try {
    await mongoose.connect(mongoUri);

    const user = await User.findOneAndUpdate(
      { email: adminEmail },
      {
        $set: {
          role: "admin",
          permissions: ADMIN_PERMISSIONS,
        },
      },
      {
        new: true,
        runValidators: true,
      },
    ).select("_id name email role permissions");

    if (!user) {
      throw new Error(`User not found: ${adminEmail}`);
    }

    console.log("Admin configured successfully:");
    console.log({
      id: user.id,
      email: user.email,
      role: user.role,
      permissions: user.permissions,
    });
  } finally {
    await mongoose.disconnect();
  }
}

setAdmin().catch((error: unknown) => {
  const message =
    error instanceof Error ? error.message : "Unknown error";

  console.error("Admin setup failed:", message);
  process.exitCode = 1;
});