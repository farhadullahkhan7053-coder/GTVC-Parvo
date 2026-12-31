import fs from "fs";
import path from "path";
import mysql from "mysql2/promise";

// Manually parse .env file if it exists
const envPath = path.join(process.cwd(), ".env");
const config = {};
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, "utf8");
  envContent.split("\n").forEach(line => {
    const parts = line.split("=");
    if (parts.length >= 2) {
      const key = parts[0].trim();
      const val = parts.slice(1).join("=").trim();
      config[key] = val;
    }
  });
}

// 1. Clean mock_db.json
const mockDbPath = path.join(process.cwd(), "database", "mock_db.json");
if (fs.existsSync(mockDbPath)) {
  try {
    const data = JSON.parse(fs.readFileSync(mockDbPath, "utf8"));
    
    // Clear course images
    if (Array.isArray(data.courses)) {
      data.courses.forEach(c => {
        c.image = "";
      });
    }
    
    // Clear gallery
    data.gallery = [];
    
    // Clear announcement attachments
    if (Array.isArray(data.announcements)) {
      data.announcements.forEach(a => {
        a.attachment = "";
      });
    }
    
    fs.writeFileSync(mockDbPath, JSON.stringify(data, null, 2), "utf8");
    console.log("mock_db.json successfully updated (cleared course images, gallery, and announcement attachments).");
  } catch (e) {
    console.error("Error updating mock_db.json:", e);
  }
} else {
  console.log("mock_db.json not found.");
}

// 2. Clean MySQL Database if running
async function cleanDatabase() {
  const dbName = config.DB_NAME || process.env.DB_NAME;
  if (!dbName) {
    console.log("No DB_NAME in env, skipping MySQL cleanup.");
    return;
  }
  
  let connection;
  try {
    connection = await mysql.createConnection({
      host: config.DB_HOST || process.env.DB_HOST || "localhost",
      port: Number(config.DB_PORT || process.env.DB_PORT || 3306),
      user: config.DB_USER || process.env.DB_USER || "root",
      password: config.DB_PASSWORD || process.env.DB_PASSWORD || "",
      database: dbName,
    });
    
    console.log("Connected to MySQL database.");
    
    // Clear courses image column
    const [cRes] = await connection.execute("UPDATE courses SET image = ''");
    console.log(`Cleared image in courses table. Rows affected: ${cRes.affectedRows}`);
    
    // Clear gallery table
    const [gRes] = await connection.execute("TRUNCATE TABLE gallery");
    console.log("Truncated gallery table.");
    
    // Clear announcements attachment column
    const [aRes] = await connection.execute("UPDATE announcements SET attachment = ''");
    console.log(`Cleared attachment in announcements table. Rows affected: ${aRes.affectedRows}`);
    
    await connection.end();
    console.log("MySQL database clean-up done.");
  } catch (err) {
    console.log("Could not clean MySQL database (perhaps MySQL is not running or credentials differed). Error:", err.message);
  }
}

cleanDatabase();
