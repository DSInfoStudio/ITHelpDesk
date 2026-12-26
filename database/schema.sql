-- ============================================
-- IT Helpdesk Database Schema
-- ============================================

CREATE DATABASE IF NOT EXISTS it_helpdesk
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE it_helpdesk;

-- --------------------------------------------
-- Table: tickets
-- Stores every support request.
-- --------------------------------------------
CREATE TABLE IF NOT EXISTS tickets (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  full_name       VARCHAR(120)  NOT NULL,
  email           VARCHAR(180)  NOT NULL,
  department      VARCHAR(100)  NOT NULL,
  phone           VARCHAR(30)   NOT NULL,
  device_details  VARCHAR(255)  NOT NULL,
  location        VARCHAR(150)  NOT NULL,
  category        ENUM('Laptop / Hardware','Wi-Fi / Network','Software Access','Email / Account','Other') NOT NULL,
  priority        ENUM('Low','Medium','High') NOT NULL DEFAULT 'Medium',
  description     TEXT          NOT NULL,
  attachment_path VARCHAR(255)  NULL,
  attachment_name VARCHAR(255)  NULL,
  status          ENUM('Open','In Progress','Resolved') NOT NULL DEFAULT 'Open',
  created_at      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  INDEX idx_status     (status),
  INDEX idx_priority   (priority),
  INDEX idx_created_at (created_at),
  INDEX idx_email      (email)
) ENGINE=InnoDB;

-- --------------------------------------------
-- Table: ticket_status_history
-- Audit trail of every status change.
-- --------------------------------------------
CREATE TABLE IF NOT EXISTS ticket_status_history (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  ticket_id   INT NOT NULL,
  old_status  ENUM('Open','In Progress','Resolved') NULL,
  new_status  ENUM('Open','In Progress','Resolved') NOT NULL,
  changed_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  changed_by  VARCHAR(120) DEFAULT 'IT Team',

  CONSTRAINT fk_history_ticket
    FOREIGN KEY (ticket_id) REFERENCES tickets(id)
    ON DELETE CASCADE,

  INDEX idx_ticket_id (ticket_id)
) ENGINE=InnoDB;

-- --------------------------------------------
-- Sample seed data (optional)
-- --------------------------------------------
INSERT INTO tickets
  (full_name, email, department, phone, device_details, location, category, priority, description, status)
VALUES
  ('Emma Watson','emma.w@company.com','Marketing','+1 555 100 2000','MacBook Pro 16, macOS Sonoma','Floor 2, Desk 4','Laptop / Hardware','High','Laptop overheats and shuts down randomly.','Open'),
  ('James Lee','james.l@company.com','Engineering','+1 555 300 4000','Dell XPS 15, Windows 11','Floor 4, Desk 11','Wi-Fi / Network','Medium','Wi-Fi keeps disconnecting every 10 minutes.','In Progress'),
  ('Olivia Martinez','olivia.m@company.com','Finance','+1 555 500 6000','HP EliteBook, Windows 10','Floor 1, Desk 7','Software Access','Low','Need access to SAP reporting module.','Resolved');