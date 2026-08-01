import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const app = express();
const PORT = 3000;

app.use(express.json());

// API route for Stoic Expert advice
app.post('/api/stoic-expert', async (req, res) => {
  try {
    const { philosopher, userQuestion } = req.body;

    if (!userQuestion || typeof userQuestion !== 'string') {
      return res.status(400).json({ error: 'Please provide a valid question or situation.' });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // Fallback synthesis if no key present
      return res.json({
        answer: `As a follower of Stoicism, when facing "${userQuestion.slice(0, 50)}...", remember the Dichotomy of Control. You cannot control external events, only your internal response. Hold fast to virtue, act with courage, and maintain tranquility.`,
        relevantQuote: "You have power over your mind - not outside events. Realize this, and you will find strength.",
        sourceWork: "Meditations"
      });
    }

    const ai = new GoogleGenAI({ apiKey });

    const systemPrompt = `You are ${philosopher || 'Marcus Aurelius'}, the ancient Stoic master. 
A student is asking for your Stoic wisdom regarding a modern dilemma or life situation:
"${userQuestion}"

Respond in character as ${philosopher || 'Marcus Aurelius'}, using authentic Stoic principles (Dichotomy of Control, Amor Fati, Memento Mori, Virtue Ethics, Logos).
Keep your answer clear, deeply empathetic yet uncompromisingly rational, and under 150 words.
At the end, include a relevant quote from your historical writings and name the work it comes from.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: systemPrompt,
    });

    const text = response.text || '';

    return res.json({
      answer: text,
      philosopher: philosopher || 'Marcus Aurelius',
    });

  } catch (error) {
    console.error('Error generating Stoic response:', error);
    return res.status(500).json({ 
      error: 'Failed to consult the Stoic expert. Please try again.',
      answer: "In times of hardship, reflect upon what is strictly within your control. Focus your judgment on wisdom and virtue.",
      relevantQuote: "It is not what happens to you, but how you react to it that matters.",
      sourceWork: "Enchiridion"
    });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Stoicism 101 server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
