import express from 'express';
import cors from 'cors';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(__dirname, 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');
const ANALYTICS_FILE = path.join(DATA_DIR, 'analytics.json');

const PORT = Number(process.env.PORT) || 5000;

const VERIFIED_FACTS = {
  name: 'Gopal Kumar',
  education: 'B.Tech CSE (AI/ML), Second Year at MIMIT Malout, Punjab (I.K. Gujral PTU, 2025–2029)',
  email: 'gopalkumar977156@gmail.com',
  github: 'https://github.com/gopalkrdev',
  linkedin: 'https://www.linkedin.com/in/gopal-kumar01/',
  brand: 'Founder, NTech Gopalji (ntechgopalji.odoo.com)',
  skills:
    'C++, Python, JavaScript, C, Java, SQL, HTML, CSS, React, Next.js, Node.js, Express.js, FastAPI, REST APIs, WebSockets, PostgreSQL, SQLite, Supabase, Prisma ORM, NumPy, Pandas, Isolation Forest, Docker, Docker Compose, Git/GitHub',
  projects: [
    'PassiveShield: Network threat detection prototype (Python, FastAPI, SQLite, NumPy, WebSockets, Isolation Forest) benchmarked at 5,000 flows / ~6,584 flows/sec with 0.411 ms P95 detection time.',
    'PaperVault: PTU previous-year question paper platform with AI topic pattern analysis (React, Node.js, Supabase, Cloudinary).',
    'TechPath B.Tech: Full-stack learning platform with Next.js, Node.js, Prisma, PostgreSQL, and Docker Compose.',
    'SARvatra (NASA Space Apps Challenge 2026): 6-member team flood-extent mapping tool using NISAR SAR data (React, FastAPI, Python, h5py, rasterio) for Sivasagar, Assam.',
    'C++ DSA Practice Repository (github.com/gopalkrdev/cpp-dsa): Public C++ implementations of arrays, strings, recursion, searching, sorting, linked lists, stacks, and queues.',
    'CyberKavach (Rajasthan Police Hackathon 2026) & Zero Trace (Smart India Hackathon).',
  ],
  certification:
    'Climate Change Induced Disasters — IIRS, ISRO, Dehradun (June 2026).',
};

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJson(filePath, fallback) {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

async function writeJson(filePath, data) {
  await ensureDataDir();
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
}

function answerFromFacts(question) {
  const q = question.toLowerCase();
  if (q.includes('passiveshield') || q.includes('threat') || q.includes('cyber')) {
    return `${VERIFIED_FACTS.projects[0]} He also built CyberKavach (Rajasthan Police Hackathon 2026) and Zero Trace (Smart India Hackathon).`;
  }
  if (q.includes('papervault') || q.includes('ptu')) {
    return VERIFIED_FACTS.projects[1];
  }
  if (q.includes('techpath')) {
    return VERIFIED_FACTS.projects[2];
  }
  if (q.includes('sarvatra') || q.includes('nasa') || q.includes('space')) {
    return VERIFIED_FACTS.projects[3];
  }
  if (q.includes('dsa') || q.includes('c++') || q.includes('cpp')) {
    return VERIFIED_FACTS.projects[4];
  }
  if (q.includes('skill') || q.includes('stack') || q.includes('tech')) {
    return `Gopal Kumar's verified stack: ${VERIFIED_FACTS.skills}.`;
  }
  if (q.includes('educat') || q.includes('college') || q.includes('mimit') || q.includes('cert')) {
    return `${VERIFIED_FACTS.education}. Certification: ${VERIFIED_FACTS.certification}`;
  }
  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('intern')) {
    return `Gopal Kumar (${VERIFIED_FACTS.education}) is open to software development, backend, and AI/ML internships. Contact: ${VERIFIED_FACTS.email} | GitHub: ${VERIFIED_FACTS.github} | LinkedIn: ${VERIFIED_FACTS.linkedin}`;
  }
  return `${VERIFIED_FACTS.name} is a ${VERIFIED_FACTS.education}. Key projects include PassiveShield, PaperVault, TechPath B.Tech, SARvatra, and his C++ DSA repository.`;
}

const app = express();
app.use(cors());
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'gopal-portfolio-api', timestamp: new Date().toISOString() });
});

app.get('/api/analytics', async (_req, res) => {
  const analytics = await readJson(ANALYTICS_FILE, { visits: 0, lastVisit: null });
  res.json(analytics);
});

app.post('/api/analytics/visit', async (_req, res) => {
  const analytics = await readJson(ANALYTICS_FILE, { visits: 0, lastVisit: null });
  analytics.visits += 1;
  analytics.lastVisit = new Date().toISOString();
  await writeJson(ANALYTICS_FILE, analytics);
  res.json(analytics);
});

app.post('/api/contact', async (req, res) => {
  const { name, email, phone = '', subject, message } = req.body || {};

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof phone !== 'string' ||
    typeof subject !== 'string' ||
    typeof message !== 'string'
  ) {
    return res.status(400).json({ error: 'Invalid form payload.' });
  }

  const trimmed = {
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    subject: subject.trim(),
    message: message.trim(),
  };

  if (trimmed.name.length < 2 || !trimmed.subject || !trimmed.message) {
    return res.status(400).json({ error: 'Name, subject, and message cannot be empty.' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  if (trimmed.phone) {
    const digits = trimmed.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      return res.status(400).json({ error: 'Please enter a valid 10–15 digit phone number.' });
    }
  }

  const entry = {
    id: `msg_${Date.now()}`,
    ...trimmed,
    receivedAt: new Date().toISOString(),
  };

  const existing = await readJson(MESSAGES_FILE, []);
  existing.push(entry);
  await writeJson(MESSAGES_FILE, existing);

  return res.status(201).json({
    ok: true,
    delivered: true,
    id: entry.id,
    message: 'Your message has been saved to the local server.',
  });
});

app.post('/api/ai/chat', async (req, res) => {
  const question = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
  if (!question) {
    return res.status(400).json({ error: 'Question is required.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    try {
      const prompt = `You are Gopal Kumar's portfolio AI assistant. Answer concisely (2-4 sentences) using ONLY these verified facts:\n${JSON.stringify(
        VERIFIED_FACTS
      )}\n\nQuestion: ${question}`;

      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
          apiKey
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }] }),
        }
      );

      if (geminiRes.ok) {
        const data = await geminiRes.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          return res.json({ reply: text, mode: 'gemini' });
        }
      }
    } catch {
      // Fall back to deterministic grounded answer
    }
  }

  return res.json({ reply: answerFromFacts(question), mode: 'grounded' });
});

// Serve built frontend in production
const distDir = path.join(ROOT_DIR, 'dist');
app.use(express.static(distDir));
app.get('/{*splat}', async (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  try {
    await fs.access(path.join(distDir, 'index.html'));
    return res.sendFile(path.join(distDir, 'index.html'));
  } catch {
    return res.status(404).json({ error: 'Frontend build not found. Run npm run build first.' });
  }
});

app.listen(PORT, () => {
  console.log(`Portfolio backend API listening on http://localhost:${PORT}`);
});
