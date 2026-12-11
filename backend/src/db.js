const fs = require('fs');
const path = require('path');

const defaultStorePath = process.env.DATA_FILE_PATH
  ? path.resolve(process.cwd(), process.env.DATA_FILE_PATH)
  : path.join(__dirname, '../data/store.json');

function initStorage(filePath = defaultStorePath) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(filePath)) {
    const initialData = { habits: [], tasks: [] };
    fs.writeFileSync(filePath, JSON.stringify(initialData, null, 2), 'utf-8');
  }
}

function readData(filePath = defaultStorePath) {
  initStorage(filePath);
  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.habits)) parsed.habits = [];
    if (!Array.isArray(parsed.tasks)) parsed.tasks = [];
    return parsed;
  } catch (error) {
    console.error('Error reading data file, reinitializing:', error);
    const fallback = { habits: [], tasks: [] };
    fs.writeFileSync(filePath, JSON.stringify(fallback, null, 2), 'utf-8');
    return fallback;
  }
}

function writeData(data, filePath = defaultStorePath) {
  initStorage(filePath);
  const tempPath = `${filePath}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tempPath, filePath);
}

module.exports = {
  readData,
  writeData,
  initStorage
};
