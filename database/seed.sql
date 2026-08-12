-- Password for every demo account: Password123!
INSERT INTO users (name,email,password_hash,role) VALUES
('Admin User','admin@fundsroom.test','$2b$10$gs74C101J9lb9C2.ppQQXe3MYaX5F8nDpic4cip3RNuqP0kDXPnqe','ADMIN'),
('Sales User','sales@fundsroom.test','$2b$10$gs74C101J9lb9C2.ppQQXe3MYaX5F8nDpic4cip3RNuqP0kDXPnqe','SALES'),
('Warehouse User','warehouse@fundsroom.test','$2b$10$gs74C101J9lb9C2.ppQQXe3MYaX5F8nDpic4cip3RNuqP0kDXPnqe','WAREHOUSE'),
('Accounts User','accounts@fundsroom.test','$2b$10$gs74C101J9lb9C2.ppQQXe3MYaX5F8nDpic4cip3RNuqP0kDXPnqe','ACCOUNTS');
INSERT INTO customers(name,mobile,email,business_name,customer_type,status,address,notes) VALUES ('Aarav Retail','9876543210','aarav@example.com','Aarav Stores','RETAIL','ACTIVE','Mumbai','Regular customer'),('Northstar Distributors','9988776655','northstar@example.com','Northstar Distributors','DISTRIBUTOR','LEAD','Pune','Follow up this week');
INSERT INTO products(name,sku,category,unit_price,current_stock,minimum_stock,warehouse_location) VALUES ('Laptop Stand','LS-001','Accessories',1250,10,5,'A-01'),('Wireless Mouse','WM-001','Accessories',799,3,5,'A-02'),('USB-C Hub','UH-001','Electronics',2199,20,4,'B-03');
INSERT INTO stock_movements(product_id,quantity,movement_type,reason,created_by) VALUES (1,10,'IN','Initial inventory',1),(2,3,'IN','Initial inventory',1),(3,20,'IN','Initial inventory',1);
