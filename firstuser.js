// firstuser.js
const mongoose = require("mongoose");
require("dotenv").config();
const dbConnect = require("./db/db"); // Reuse your db.js connection
const AdminUser = require("./models/adminUser.model"); // Adjust path if needed

// Default admin credentials
const DEFAULT_USERNAME = "ooijask88";
const DEFAULT_PASSWORD = "iojots52@3";

const createFirstAdmin = async () => {
  try {
    // Connect to the database
    await dbConnect();

    // Check if an admin already exists
    const existingAdmin = await AdminUser.findOne();
    if (existingAdmin) {
      console.log("⚠️ Admin user already exists:", existingAdmin.username);
      process.exit(0);
    }

    // Create the first admin user
    const admin = new AdminUser({
      username: DEFAULT_USERNAME,
      password: DEFAULT_PASSWORD,
    });

    await admin.save();
    console.log("✅ First admin user created successfully!");
    console.log(`Username: ${DEFAULT_USERNAME}, Password: ${DEFAULT_PASSWORD}`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Error creating admin user:", err);
    process.exit(1);
  }
};

// Run the script
createFirstAdmin();
