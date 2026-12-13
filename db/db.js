const mongoose = require("mongoose");
const dns = require("dns");
require("dotenv").config();

const dbConnect = async () => {
  const atlasUrl = process.env.MONGO_URL?.trim();
  if (!atlasUrl) {
    console.error("MONGO_URL is required for Atlas connection. Set it in server/.env or environment variables.");
    process.exit(1);
  }

  const connectTo = async (url) => {
    const data = await mongoose.connect(url);
    console.log("database connected successfully", data.connection.host);
    return data;
  };

  try {
    return await connectTo(atlasUrl);
  } catch (error) {
    if (error.code === "ECONNREFUSED" && error.syscall === "querySrv") {
      console.warn("Atlas SRV lookup failed. Retrying with public DNS servers (8.8.8.8, 1.1.1.1)...");
      dns.setServers(["8.8.8.8", "1.1.1.1"]);
      try {
        return await connectTo(atlasUrl);
      } catch (retryError) {
        console.error("Atlas retry with public DNS failed", retryError);
        process.exit(1);
      }
    }

    console.error("Atlas connection failed", error);
    process.exit(1);
  }
};

module.exports = dbConnect;