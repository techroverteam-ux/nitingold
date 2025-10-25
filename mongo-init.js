// MongoDB initialization script
db = db.getSiblingDB('aurora-gold-erp');

// Create collections
db.createCollection('users');
db.createCollection('products');
db.createCollection('orders');
db.createCollection('carts');
db.createCollection('invoices');

// Create indexes for better performance
db.users.createIndex({ "email": 1 }, { unique: true });
db.products.createIndex({ "sku": 1 }, { unique: true });
db.products.createIndex({ "category": 1, "subcategory": 1 });
db.orders.createIndex({ "orderId": 1 }, { unique: true });
db.orders.createIndex({ "userId": 1 });
db.invoices.createIndex({ "invoiceNumber": 1 }, { unique: true });
db.invoices.createIndex({ "customerId": 1 });

print('Aurora Gold ERP database initialized successfully!');