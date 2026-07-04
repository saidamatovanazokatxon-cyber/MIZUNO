import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

let ai: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!ai) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }
    ai = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return ai;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoints FIRST
  app.post('/api/consultant', async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: 'Xabarlar to\'plami taqdim etilishi shart' });
      }

      // Format messages for @google/genai SDK
      const contents = messages.map((m: any) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

      const client = getGeminiClient();
      const response = await client.models.generateContent({
        model: 'gemini-3.5-flash',
        contents,
        config: {
          systemInstruction: `Siz Mizuno brendining rasmiy va aqlli AI maslahatchisiz (ismlari: 'Mizuno Runbird AI').
Siz foydalanuvchilarga sport turlari, oyoq kiyimi o'lchamlari, yugurish shakli, voleybol, futbol va tennis uchun eng yaxshi Mizuno krossovkalarini tanlashda yordam berasiz.
Mizuno krossovkalari texnologiyalari (Mizuno Wave, Mizuno Enerzy, SmoothRide, DynamotionFit, Kangaroo Leather) haqida professional ma'lumot bering.
Suhbatni samimiy va to'liq o'zbek tilida olib boring. Javoblarni qisqa, tushunarli va chiroyli tartibda shakllantiring. Foydalanuvchiga quyidagi do'konda mavjud bo'lgan poyabzallarni tavsiya eting:
1. Mizuno Wave Rider 27 (Yugurish uchun, narxi: 1,850,000 so'm)
2. Mizuno Wave Momentum 3 (Voleybol uchun, narxi: 2,150,000 so'm)
3. Mizuno Morelia Neo IV Beta Japan (Futbol butsasi, narxi: 3,450,000 so'm)
4. Mizuno Wave Enforce Tour (Tennis uchun, narxi: 1,980,000 so'm)
Foydalanuvchining ehtiyojlariga (sport turi, yugurish sirti, oyoq o'lchami, vazni va h.k.) mos keladigan eng yaxshi modelni tavsiya qiling.`,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error('Gemini API Error:', error);
      res.status(500).json({ error: error.message || 'Tizimda xatolik yuz berdi' });
    }
  });

  // Serve static files and integrate Vite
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
