import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

let dbConnected = false;
try {
  if (process.env.MONGODB_URI) {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    dbConnected = true;
    console.log('Connected to MongoDB');
  } else {
    console.warn('MONGODB_URI not set — skipping MongoDB connection');
  }
} catch (e) {
  console.error('Failed to connect to MongoDB, falling back to file storage', e);
}


const app = express();
const PORT = process.env.PORT || 4000;
const DATA_DIR = path.resolve('./data');
const DATA_FILE = path.join(DATA_DIR, 'feedback.json');

const FeedbackSchema = new mongoose.Schema({
  rating: { type: Number, required: true },
  comment: String,
  submittedAt: { type: Date, default: Date.now },
});
const Feedback = mongoose.model('Feedback', FeedbackSchema);


app.use(cors());
app.use(express.json());

async function ensureDataFile() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    try {
      await fs.access(DATA_FILE);
    } catch (e) {
      await fs.writeFile(DATA_FILE, '[]', 'utf8');
    }
  } catch (e) {
    console.error('Failed to ensure data file', e);
  }
}

app.post('/feedback', async (req, res) => {
  const { rating, comment } = req.body;
  if (!rating) return res.status(400).json({ error: 'rating is required' });
  if (dbConnected) {
    try {
      const doc = await Feedback.create({ rating, comment });
      return res.status(201).json({ ok: true, id: doc._id });
    } catch (err) {
      console.error('DB save failed, falling back to file', err);
      // fall through to file save
    }
  }

  // fallback: save to file
  try {
    await ensureDataFile();
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const items = JSON.parse(raw || '[]');
    items.push({ rating, comment, receivedAt: new Date().toISOString() });
    await fs.writeFile(DATA_FILE, JSON.stringify(items, null, 2), 'utf8');
    return res.status(201).json({ ok: true, fallback: true });
  } catch (e) {
    console.error('Failed to save feedback to file', e);
    return res.status(500).json({ error: 'failed to save feedback' });
  }
});

app.get('/feedback', async (req, res) => {
  if (dbConnected) {
    try {
      const docs = await Feedback.find().sort({ submittedAt: -1 }).lean();
      return res.json(docs);
    } catch (e) {
      console.error('Failed to read from DB, falling back to file', e);
    }
  }

  try {
    await ensureDataFile();
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const items = JSON.parse(raw || '[]');
    return res.json(items);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'failed to read feedback' });
  }
});

app.listen(PORT, () => {
  console.log(`Feedback API listening on http://localhost:${PORT}`);
});
