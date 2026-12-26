import express from 'express';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';
import ticketRoutes from './routes/ticketRoutes';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

app.use('/api', ticketRoutes);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`✅ Helpdesk API running on http://localhost:${PORT}`));