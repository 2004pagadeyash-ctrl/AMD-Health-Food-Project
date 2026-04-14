const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const DB_PATH = path.join(__dirname, '../data/local_db.json');

// Ensure data directory exists
if (!fs.existsSync(path.join(__dirname, '../data'))) {
  fs.mkdirSync(path.join(__dirname, '../data'), { recursive: true });
}

// Initial DB structure
const initialData = {
  users: [],
  history: []
};

class LocalDB {
  constructor() {
    this.data = this.load();
  }

  load() {
    try {
      if (fs.existsSync(DB_PATH)) {
        const raw = fs.readFileSync(DB_PATH);
        return JSON.parse(raw);
      }
    } catch (err) {
      console.error('Error loading LocalDB, resetting to empty', err);
    }
    return initialData;
  }

  save() {
    try {
      fs.writeFileSync(DB_PATH, JSON.stringify(this.data, null, 2));
    } catch (err) {
      console.error('Error saving LocalDB', err);
    }
  }

  // User Operations
  async findUserByEmail(email) {
    return this.data.users.find(u => u.email === email);
  }

  async findUserById(id) {
    const user = this.data.users.find(u => u._id === id);
    if (user) {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }
    return null;
  }

  async createUser(userData) {
    const newUser = {
      _id: uuidv4(),
      ...userData,
      createdAt: new Date().toISOString()
    };
    this.data.users.push(newUser);
    this.save();
    return newUser;
  }

  // History Operations
  async getHistoryByUserId(userId) {
    return this.data.history
      .filter(h => h.user === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  async saveHistory(historyData) {
    const newRecord = {
      _id: uuidv4(),
      ...historyData,
      createdAt: new Date().toISOString()
    };
    this.data.history.push(newRecord);
    this.save();
    return newRecord;
  }

  async deleteHistory(id, userId) {
    const initialLen = this.data.history.length;
    this.data.history = this.data.history.filter(h => h._id !== id || h.user !== userId);
    const deleted = initialLen !== this.data.history.length;
    if (deleted) this.save();
    return deleted;
  }

  async findHistoryById(id) {
     return this.data.history.find(h => h._id === id);
  }
}

module.exports = new LocalDB();
