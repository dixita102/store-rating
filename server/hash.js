const bcrypt = require("bcrypt");

async function generateHashes() {
  console.log("Admin:", await bcrypt.hash("admin123", 10));
  console.log("Owner:", await bcrypt.hash("rahul123", 10));
  console.log("User:", await bcrypt.hash("user123", 10));
  console.log("Dixita:", await bcrypt.hash("dixita123", 10));
}

generateHashes();