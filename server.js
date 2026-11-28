import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve compiled static assets from the Vite build directory
app.use(express.static(path.join(__dirname, 'dist')));

// API Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'Naveenkumar S. Portfolio Server',
    developer: 'Naveenkumar S.',
    role: 'Full-Stack Software Developer',
    timestamp: new Date().toISOString(),
  });
});

// API Contact Endpoint (Receives Inquiries)
app.post('/api/contact', (req, res) => {
  const { name, email, phone, company, role, message, mode } = req.body;
  console.log(`[Contact Inquiry] Mode: ${mode || 'hr'}, Name: ${name}, Email: ${email}`);

  res.status(200).json({
    success: true,
    message: 'Inquiry received successfully. Naveenkumar will respond shortly.',
    recipient: mode === 'freelance' ? 'naveenkumars.work@gmail.com' : 'naveenkumarstalin1@gmail.com',
  });
});

// SPA Fallback for Client-Side Routing (Compatible with Express 5)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Portfolio server running on http://localhost:${PORT}`);
});
