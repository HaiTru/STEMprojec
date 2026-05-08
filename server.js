require('dotenv').config()

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Song analysis endpoint
app.post('/api/analyze', async (req, res) => {
  const { song } = req.body;
  if (!song) return res.status(400).json({ error: 'No song provided' });

  // API key can come from request body (sent by frontend) or from environment variable
const apiKey = process.env.GROQ_API_KEY;
if (!apiKey) {
  return res.status(500).json({ error: 'API key not configured' });
}

try {
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: `You are a music theory expert and educator who explains music theory in an exciting, accessible way.

The user will give you a song name. Provide a rich music theory analysis of it.

Respond ONLY with a JSON object — no markdown, no preamble. Format:
{
  "title": "Song Title",
  "artist": "Artist Name",
  "key": "e.g. A minor",
  "tempo_feel": "e.g. Slow ballad / Driving rock / Laid-back groove",
  "tags": ["e.g. Minor key", "Power chords", "I-V-vi-IV progression", "Pentatonic scale"],
  "sections": [
    { "heading": "The Key & Scale", "body": "explanation..." },
    { "heading": "The Chord Progression", "body": "explanation..." },
    { "heading": "What Creates the Emotion", "body": "explanation..." },
    { "heading": "The Hook or Melody", "body": "explanation..." }
  ]
}

Be specific, insightful, and teach the user something real.
Connect theory directly to what they hear and feel.
If you don't know the exact song, make a reasonable educated analysis based on what you know about the artist/genre.
Always frame it as "why it sounds good" not just technical facts.`
        },
        {
          role: 'user',
          content: `Analyze: "${song}"`
        }
      ],
      temperature: 0.8,
      max_tokens: 1000,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    return res.status(response.status).json({
      error: data.error?.message || 'API error'
    });
  }

  const text = data.choices?.[0]?.message?.content || '';
  const clean = text.replace(/```json|```/g, '').trim();

  const parsed = JSON.parse(clean);
    res.json(parsed);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Analysis failed. Try again.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🎵  Music Theory app running!`);
  console.log(`👉  Open http://localhost:${PORT} in your browser\n`);
});
