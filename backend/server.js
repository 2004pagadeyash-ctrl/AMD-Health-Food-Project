require('dotenv').config();
const app = require('./src/app');

// Portable Database Mode (Local JSON)
console.log("Starting NutriScan Backend in Portable Mode...");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  console.log(`JSON Persistence active at: backend/src/data/local_db.json`);
});
