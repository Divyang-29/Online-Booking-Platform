const db = require("./config/db");

db.query("SELECT 1", (err, results) => {
  if (err) {
    console.error("MySQL Connection Failed ❌", err);
  } else {
    console.log("MySQL Connected Successfully ✅");
  }
  process.exit();
});
