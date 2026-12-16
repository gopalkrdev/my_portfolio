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
  certification: 'Climate Change Induced Disasters — IIRS, ISRO, Dehradun (June 2026).',
};

function answerFromFacts(question) {
  const q = question.toLowerCase();
  if (q.includes('passiveshield') || q.includes('threat') || q.includes('cyber')) {
    return `${VERIFIED_FACTS.projects[0]} He also built CyberKavach (Rajasthan Police Hackathon 2026) and Zero Trace (Smart India Hackathon).`;
  }
  if (q.includes('papervault') || q.includes('ptu')) return VERIFIED_FACTS.projects[1];
  if (q.includes('techpath')) return VERIFIED_FACTS.projects[2];
  if (q.includes('sarvatra') || q.includes('nasa') || q.includes('space')) {
    return VERIFIED_FACTS.projects[3];
  }
  if (q.includes('dsa') || q.includes('c++') || q.includes('cpp')) return VERIFIED_FACTS.projects[4];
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

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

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
        if (text) return res.status(200).json({ reply: text, mode: 'gemini' });
      }
    } catch {
      // Fallback to grounded answer
    }
  }

  return res.status(200).json({ reply: answerFromFacts(question), mode: 'grounded' });
}
