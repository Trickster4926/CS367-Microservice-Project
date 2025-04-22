-- ตารางลูกค้า
CREATE TABLE Customers (
    customer_id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255)
);

-- ตารางสินค้า
CREATE TABLE Products (
    product_id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    unit_price DECIMAL(12, 2) NOT NULL,
    current_stock INT NOT NULL DEFAULT 0,
    holding_cost_per_unit DECIMAL(12, 2) DEFAULT 0.00
);

-- ตารางการขาย
CREATE TABLE Sales (
    sale_id SERIAL PRIMARY KEY,
    sale_date DATE NOT NULL,
    customer_id INT REFERENCES Customers(customer_id),
    total_amount DECIMAL(12, 2) NOT NULL
);

-- รายการสินค้าที่ขาย
CREATE TABLE SalesItems (
    sale_item_id SERIAL PRIMARY KEY,
    sale_id INT REFERENCES Sales(sale_id) ON DELETE CASCADE,
    product_id INT REFERENCES Products(product_id),
    quantity INT NOT NULL,
    unit_price DECIMAL(12, 2) NOT NULL
);

-- ใบแจ้งหนี้
CREATE TABLE Invoices (
    invoice_id SERIAL PRIMARY KEY,
    sale_id INT REFERENCES Sales(sale_id) ON DELETE CASCADE,
    invoice_date DATE NOT NULL,
    status VARCHAR(50) NOT NULL
);

-- การเปลี่ยนแปลงของคลังสินค้า
CREATE TABLE InventoryTransactions (
    transaction_id SERIAL PRIMARY KEY,
    product_id INT REFERENCES Products(product_id),
    transaction_type VARCHAR(50) CHECK (transaction_type IN ('stock_in', 'stock_out')),
    quantity INT NOT NULL,
    transaction_date DATE NOT NULL,
    related_sale_id INT REFERENCES Sales(sale_id)
);
