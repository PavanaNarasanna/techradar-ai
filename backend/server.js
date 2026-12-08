import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Initial static data
const mockTechnologies = [
  { id: 1, name: 'React.js', category: 'Frontend', baseScore: 92 },
  { id: 2, name: 'Remix', category: 'Frontend', baseScore: 84 },
  { id: 3, name: 'Next.js', category: 'Frontend', baseScore: 89 },
  { id: 4, name: 'PostgreSQL', category: 'Database', baseScore: 88 },
  { id: 5, name: 'Tailwind CSS', category: 'Frontend', baseScore: 90 },
  { id: 6, name: 'Docker', category: 'DevOps', baseScore: 93 }
];

// Endpoint 1: Get all initial technologies
app.get('/api/technologies', (req, res) => {
  res.json(mockTechnologies);
});

// Endpoint 2: AI Trend Analysis Generator
app.post('/api/ai-analyze', async (req, res) => {
  const { techName } = req.body;

  if (!techName) {
    return res.status(400).json({ error: 'Technology name is required' });
  }

  try {
    const prompt = `Analyze the technology "${techName}" in 2026. 
Provide a JSON response describing its popularity, status, summary, and top 3 pros.`;

    // FIX 1: Use 'gemini-1.5-flash' or 'gemini-2.0-flash'
    // FIX 2: Configured responseSchema to guarantee valid JSON output
    // Replace 'gemini-1.5-flash' with 'gemini-2.0-flash'
const response = await ai.models.generateContent({
  model: "gemini-2.0-flash",
  contents: prompt,
  config: {
    responseMimeType: "application/json",
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        popularityScore: { type: Type.INTEGER },
        status: { type: Type.STRING },
        summary: { type: Type.STRING },
        topPros: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      },
      required: ["popularityScore", "status", "summary", "topPros"]
    }
  }
});

    const aiData = JSON.parse(response.text);
    res.json({ techName, ...aiData });
  } catch (error) {
    console.error('AI Error:', error);
    res.status(500).json({ error: 'Failed to generate AI insights' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});