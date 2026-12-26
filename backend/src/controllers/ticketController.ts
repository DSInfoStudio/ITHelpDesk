import { Request, Response } from 'express';
import { pool } from '../config/db';
import { Ticket, TicketStatus } from '../types/ticket';

// GET /api/tickets  (employee view – all tickets, public)
export const getAllTickets = async (_req: Request, res: Response) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, full_name, department, category, priority, status, created_at, updated_at
       FROM tickets ORDER BY created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch tickets' });
  }
};

// GET /api/tickets/it  (IT dashboard – full details + optional status filter)
export const getItTickets = async (req: Request, res: Response) => {
  try {
    const { status } = req.query;
    let sql = `SELECT * FROM tickets`;
    const params: any[] = [];
    if (status && status !== 'all') {
      sql += ` WHERE status = ?`;
      params.push(status);
    }
    sql += ` ORDER BY created_at DESC`;
    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch tickets' });
  }
};

// GET /api/tickets/:id  (full details)
export const getTicketById = async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query<Ticket[]>(
      `SELECT * FROM tickets WHERE id = ?`, [req.params.id]
    );
    const ticket = (rows as any)[0];
    if (!ticket) return res.status(404).json({ error: 'Ticket not found' });
    res.json(ticket);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch ticket' });
  }
};

// POST /api/tickets  (create ticket, optional file)
export const createTicket = async (req: Request, res: Response) => {
  try {
    const {
      full_name, email, department, phone, device_details,
      location, category, priority, description,
    } = req.body;

    if (!full_name || !email || !department || !phone || !device_details ||
        !location || !category || !description) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const attachment_path = req.file ? `/uploads/${req.file.filename}` : null;
    const attachment_name = req.file ? req.file.originalname : null;

    const [result] = await pool.query<any>(
      `INSERT INTO tickets
        (full_name, email, department, phone, device_details, location,
         category, priority, description, attachment_path, attachment_name, status)
       VALUES (?,?,?,?,?,?,?,?,?,?,?, 'Open')`,
      [full_name, email, department, phone, device_details, location,
       category, priority, description, attachment_path, attachment_name]
    );

    const [rows] = await pool.query<any>(
      `SELECT * FROM tickets WHERE id = ?`, [result.insertId]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create ticket' });
  }
};

// PATCH /api/tickets/:id/status  (IT only – update status)
export const updateTicketStatus = async (req: Request, res: Response) => {
  try {
    const { status } = req.body as { status: TicketStatus };
    const valid: TicketStatus[] = ['Open', 'In Progress', 'Resolved'];
    if (!valid.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const [existing] = await pool.query<any>(
      `SELECT status FROM tickets WHERE id = ?`, [req.params.id]
    );
    if (!(existing as any).length) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    const oldStatus = (existing as any)[0].status;
    if (oldStatus === status) {
      return res.json({ message: 'Status unchanged' });
    }

    await pool.query(
      `UPDATE tickets SET status = ? WHERE id = ?`, [status, req.params.id]
    );

    await pool.query(
      `INSERT INTO ticket_status_history (ticket_id, old_status, new_status)
       VALUES (?, ?, ?)`, [req.params.id, oldStatus, status]
    );

    const [rows] = await pool.query<any>(
      `SELECT * FROM tickets WHERE id = ?`, [req.params.id]
    );
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update status' });
  }
};

// GET /api/tickets/stats/summary
export const getStats = async (_req: Request, res: Response) => {
  try {
    const [rows] = await pool.query<any>(
      `SELECT
         COUNT(*) AS total,
         SUM(status = 'Open')         AS open,
         SUM(status = 'In Progress')  AS in_progress,
         SUM(status = 'Resolved')     AS resolved
       FROM tickets`
    );
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
};