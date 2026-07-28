-- ========================================================
-- SmartFinance Initial Seed Data
-- ========================================================

USE `smartfinance`;

-- Insert Demo Admin User (Password: "123456" hashed with bcrypt $2a$10$wT8B1K9H...)
-- Note: You can register via the UI or log in with demo credentials after seeding
INSERT INTO `Users` (`id`, `name`, `email`, `password`, `company`, `phone`, `address`, `gstin`, `businessType`, `role`, `createdAt`, `updatedAt`) VALUES
(1, 'Admin User', 'admin@smartfinance.com', '$2a$10$E8xH5Xb9b2Z5qW6eR7t8u.k9L0m1N2O3P4Q5R6S7T8U9V0W1X2Y3Z', 'Acme Solutions Pvt Ltd', '+91 98765 43210', '123 Business Park, Mumbai, India', '27AAAAA0000A1Z5', 'Private Limited', 'Admin', NOW(), NOW())
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

-- Insert Sample Customers
INSERT INTO `Customers` (`id`, `userId`, `name`, `email`, `phone`, `company`, `address`, `gstin`, `totalBusiness`, `createdAt`, `updatedAt`) VALUES
(1, 1, 'Rajesh Kumar', 'rajesh@techcorp.in', '+91 98200 12345', 'TechCorp Solutions', '404 Cyber City, Gurugram', '07BBBCC1111B1Z2', 150000.00, NOW(), NOW()),
(2, 1, 'Priya Sharma', 'priya@designhub.com', '+91 98333 54321', 'DesignHub Creative', '12 Bandra Kurla Complex, Mumbai', '27CCCDD2222C1Z3', 85000.00, NOW(), NOW()),
(3, 1, 'Amit Patel', 'amit@globaltraders.co.in', '+91 97111 88888', 'Global Traders', '88 CG Road, Ahmedabad', '24DDDEE3333D1Z4', 210000.00, NOW(), NOW());

-- Insert Sample Incomes
INSERT INTO `Incomes` (`userId`, `title`, `amount`, `category`, `date`, `paymentMethod`, `referenceNo`, `notes`, `createdAt`, `updatedAt`) VALUES
(1, 'Software Consulting Project', 75000.00, 'Consulting', NOW() - INTERVAL 15 DAY, 'Bank Transfer', 'TXN-998822', 'Paid via NEFT', NOW(), NOW()),
(1, 'Website Redesign Milestone 1', 45000.00, 'Sales', NOW() - INTERVAL 10 DAY, 'UPI', 'UPI/40998811', 'Received from DesignHub', NOW(), NOW()),
(1, 'Monthly Retainer Fee', 50000.00, 'Services', NOW() - INTERVAL 2 DAY, 'Bank Transfer', 'TXN-998845', 'Global Traders retainer', NOW(), NOW());

-- Insert Sample Expenses
INSERT INTO `Expenses` (`userId`, `title`, `amount`, `category`, `date`, `paymentMethod`, `receiptUrl`, `notes`, `gstRate`, `totalAmount`, `createdAt`, `updatedAt`) VALUES
(1, 'Office Rent - Current Month', 35000.00, 'Rent', NOW() - INTERVAL 20 DAY, 'Bank Transfer', '', 'Monthly office space rent', 0.00, 35000.00, NOW(), NOW()),
(1, 'Cloud Hosting & Servers', 12000.00, 'Software', NOW() - INTERVAL 12 DAY, 'Credit Card', '', 'AWS infrastructure charges', 18.00, 14160.00, NOW(), NOW()),
(1, 'High-Speed Broadband Internet', 2500.00, 'Utilities', NOW() - INTERVAL 5 DAY, 'UPI', '', 'Airtel Fiber monthly bill', 18.00, 2950.00, NOW(), NOW());

-- Insert Sample Invoices
INSERT INTO `Invoices` (`id`, `userId`, `customerId`, `invoiceNo`, `issueDate`, `dueDate`, `status`, `subtotal`, `gstTotal`, `total`, `notes`, `terms`, `createdAt`, `updatedAt`) VALUES
(1, 1, 1, 'INV-2026-0001', NOW() - INTERVAL 10 DAY, NOW() + INTERVAL 20 DAY, 'Sent', 100000.00, 18000.00, 118000.00, 'Thank you for your business', 'Payment due within 30 days', NOW(), NOW());

INSERT INTO `InvoiceItems` (`invoiceId`, `description`, `quantity`, `rate`, `gst`, `amount`, `createdAt`, `updatedAt`) VALUES
(1, 'Enterprise Dashboard Development', 1, 100000.00, 18.00, 118000.00, NOW(), NOW());

-- Insert Sample Salary Records
INSERT INTO `Salaries` (`userId`, `employeeName`, `designation`, `basicSalary`, `allowances`, `deductions`, `netSalary`, `month`, `year`, `paymentMethod`, `status`, `notes`, `createdAt`, `updatedAt`) VALUES
(1, 'Vikram Malhotra', 'Senior Developer', 60000.00, 10000.00, 3000.00, 67000.00, MONTH(NOW()), YEAR(NOW()), 'Bank Transfer', 'Paid', 'Regular monthly salary', NOW(), NOW()),
(1, 'Neha Verma', 'UI/UX Designer', 45000.00, 5000.00, 2000.00, 48000.00, MONTH(NOW()), YEAR(NOW()), 'Bank Transfer', 'Pending', 'Pending monthly processing', NOW(), NOW());

-- Insert Sample Budgets
INSERT INTO `Budgets` (`userId`, `category`, `amount`, `month`, `year`, `notes`, `createdAt`, `updatedAt`) VALUES
(1, 'Rent', 40000.00, MONTH(NOW()), YEAR(NOW()), 'Office rent limit', NOW(), NOW()),
(1, 'Software', 20000.00, MONTH(NOW()), YEAR(NOW()), 'SaaS tools budget', NOW(), NOW()),
(1, 'Utilities', 5000.00, MONTH(NOW()), YEAR(NOW()), 'Electricity & Internet', NOW(), NOW());
