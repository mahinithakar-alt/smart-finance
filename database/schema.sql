-- ========================================================
-- SmartFinance Database Schema Definition
-- Database: MySQL 8.0+
-- Compatible with Sequelize Models
-- ========================================================

CREATE DATABASE IF NOT EXISTS `smartfinance` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `smartfinance`;

-- Disable Foreign Key checks during schema creation
SET FOREIGN_KEY_CHECKS = 0;

-- --------------------------------------------------------
-- Table Structure for `Users`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `Users`;
CREATE TABLE `Users` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `company` VARCHAR(255) DEFAULT '',
  `phone` VARCHAR(50) DEFAULT '',
  `address` TEXT,
  `gstin` VARCHAR(50) DEFAULT '',
  `businessType` VARCHAR(100) DEFAULT '',
  `role` ENUM('Admin', 'User', 'Manager') DEFAULT 'Admin',
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table Structure for `Customers`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `Customers`;
CREATE TABLE `Customers` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `userId` INT NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) DEFAULT '',
  `phone` VARCHAR(50) DEFAULT '',
  `company` VARCHAR(255) DEFAULT '',
  `address` TEXT,
  `gstin` VARCHAR(50) DEFAULT '',
  `totalBusiness` DECIMAL(14,2) DEFAULT 0.00,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`userId`) REFERENCES `Users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_customers_userId` (`userId`),
  INDEX `idx_customers_name` (`name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table Structure for `Incomes`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `Incomes`;
CREATE TABLE `Incomes` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `userId` INT NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `amount` DECIMAL(14,2) NOT NULL,
  `category` VARCHAR(100) NOT NULL DEFAULT 'Sales',
  `date` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `paymentMethod` VARCHAR(50) DEFAULT 'Bank Transfer',
  `referenceNo` VARCHAR(100) DEFAULT '',
  `notes` TEXT,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`userId`) REFERENCES `Users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_incomes_userId` (`userId`),
  INDEX `idx_incomes_date` (`date`),
  INDEX `idx_incomes_category` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table Structure for `Expenses`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `Expenses`;
CREATE TABLE `Expenses` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `userId` INT NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `amount` DECIMAL(14,2) NOT NULL,
  `category` VARCHAR(100) NOT NULL DEFAULT 'Other',
  `date` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `paymentMethod` VARCHAR(50) DEFAULT 'Cash',
  `receiptUrl` VARCHAR(255) DEFAULT '',
  `notes` TEXT,
  `gstRate` DECIMAL(5,2) DEFAULT 0.00,
  `totalAmount` DECIMAL(14,2) NOT NULL,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`userId`) REFERENCES `Users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_expenses_userId` (`userId`),
  INDEX `idx_expenses_date` (`date`),
  INDEX `idx_expenses_category` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table Structure for `Invoices`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `Invoices`;
CREATE TABLE `Invoices` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `userId` INT NOT NULL,
  `customerId` INT DEFAULT NULL,
  `invoiceNo` VARCHAR(50) NOT NULL,
  `issueDate` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `dueDate` DATETIME NOT NULL,
  `status` ENUM('Draft', 'Sent', 'Paid', 'Overdue', 'Cancelled') NOT NULL DEFAULT 'Draft',
  `subtotal` DECIMAL(14,2) NOT NULL DEFAULT 0.00,
  `gstTotal` DECIMAL(14,2) NOT NULL DEFAULT 0.00,
  `total` DECIMAL(14,2) NOT NULL DEFAULT 0.00,
  `notes` TEXT,
  `terms` TEXT,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`userId`) REFERENCES `Users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (`customerId`) REFERENCES `Customers`(`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  INDEX `idx_invoices_userId` (`userId`),
  INDEX `idx_invoices_invoiceNo` (`invoiceNo`),
  INDEX `idx_invoices_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table Structure for `InvoiceItems`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `InvoiceItems`;
CREATE TABLE `InvoiceItems` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `invoiceId` INT NOT NULL,
  `description` VARCHAR(255) NOT NULL,
  `quantity` INT NOT NULL DEFAULT 1,
  `rate` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `gst` DECIMAL(5,2) DEFAULT 0.00,
  `amount` DECIMAL(14,2) NOT NULL DEFAULT 0.00,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`invoiceId`) REFERENCES `Invoices`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_invoice_items_invoiceId` (`invoiceId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table Structure for `Salaries`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `Salaries`;
CREATE TABLE `Salaries` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `userId` INT NOT NULL,
  `employeeName` VARCHAR(255) NOT NULL,
  `designation` VARCHAR(100) DEFAULT '',
  `basicSalary` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `allowances` DECIMAL(12,2) DEFAULT 0.00,
  `deductions` DECIMAL(12,2) DEFAULT 0.00,
  `netSalary` DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  `month` INT NOT NULL,
  `year` INT NOT NULL,
  `paymentMethod` VARCHAR(50) DEFAULT 'Bank Transfer',
  `status` ENUM('Pending', 'Paid') NOT NULL DEFAULT 'Pending',
  `notes` TEXT,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`userId`) REFERENCES `Users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_salaries_userId` (`userId`),
  INDEX `idx_salaries_month_year` (`month`, `year`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table Structure for `Budgets`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `Budgets`;
CREATE TABLE `Budgets` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `userId` INT NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `amount` DECIMAL(14,2) NOT NULL DEFAULT 0.00,
  `month` INT NOT NULL,
  `year` INT NOT NULL,
  `notes` TEXT,
  `createdAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`userId`) REFERENCES `Users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX `idx_budgets_userId` (`userId`),
  INDEX `idx_budgets_category_month_year` (`category`, `month`, `year`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Enable Foreign Key checks
SET FOREIGN_KEY_CHECKS = 1;
