import { Router } from 'express';
import {
  getAllTickets, getItTickets, getTicketById,
  createTicket, updateTicketStatus, getStats,
} from '../controllers/ticketController';
import { upload } from '../middleware/upload';

const router = Router();

router.get('/tickets', getAllTickets);
router.get('/tickets/it', getItTickets);
router.get('/tickets/stats/summary', getStats);
router.get('/tickets/:id', getTicketById);
router.post('/tickets', upload.single('attachment'), createTicket);
router.patch('/tickets/:id/status', updateTicketStatus);

export default router;