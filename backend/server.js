const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', app: 'ContentDesk - multi platform creator studio' });
});

// 1) AI Video Analysis & 30-day planner (Gemini API endpoint)
app.post('/api/ai/plan-30-days', async (req, res) => {
  const { videos = [], peakSlots = {} } = req.body;
  // Connect your GEMINI_API_KEY here to analyze titles/transcripts/frames
  res.json({
    ok: true,
    note: process.env.GEMINI_API_KEY
      ? 'GEMINI_API_KEY detected - plug in @google/genai call here.'
      : 'Add GEMINI_API_KEY in .env to enable live AI analysis.',
    plannedCount: videos.length,
    peakSlots
  });
});

// 2) Facebook Page Insights (Meta Graph API)
app.get('/api/meta/insights', async (_req, res) => {
  const pageId = process.env.META_PAGE_ID;
  const token = process.env.META_PAGE_ACCESS_TOKEN;
  if (!pageId || !token) {
    return res.status(400).json({ error: 'Set META_PAGE_ID and META_PAGE_ACCESS_TOKEN in .env' });
  }
  const url = `https://graph.facebook.com/v20.0/${pageId}/insights/page_fans_online?access_token=${token}`;
  const response = await fetch(url);
  const data = await response.json();
  res.json(data);
});

// 3) Facebook Draft Publish
app.post('/api/meta/publish', async (req, res) => {
  const { videoUrl, title, description } = req.body;
  const pageId = process.env.META_PAGE_ID;
  const token = process.env.META_PAGE_ACCESS_TOKEN;
  if (!pageId || !token) {
    return res.status(400).json({ error: 'Missing META_PAGE_ID or META_PAGE_ACCESS_TOKEN in .env' });
  }
  const response = await fetch(`https://graph.facebook.com/v20.0/${pageId}/videos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ file_url: videoUrl, title, description, access_token: token })
  });
  const data = await response.json();
  res.json(data);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`ContentDesk API running on port ${PORT}`));
