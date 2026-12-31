// Sample shop for MongoDB. Load it with: mongosh shop shop-mongo.js
// It deletes the existing products, customers and orders first.
db.products.drop();
db.customers.drop();
db.orders.drop();

db.products.insertMany([
  { _id: 1, name: "Desk Lamp", price: 899, stock: 25, category: "Lighting", tags: ["home", "office"], specs: { watt: 9, colour: "white" } },
  { _id: 2, name: "Floor Lamp", price: 2499, stock: 8, category: "Lighting", tags: ["home"], specs: { watt: 18, height: 150 } },
  { _id: 3, name: "Office Chair", price: 5499, stock: 5, category: "Furniture", tags: ["office"], specs: { colour: "black", maxWeight: 120 } },
  { _id: 4, name: "Study Table", price: 7999, stock: 3, category: "Furniture", tags: ["home", "office"], specs: { width: 120, material: "wood" } },
  { _id: 5, name: "Bookshelf", price: 3499, stock: 0, category: "Furniture", tags: ["home"], specs: { shelves: 5, material: "wood" } },
  { _id: 6, name: "Notebook", price: 60, stock: 500, category: "Stationery", tags: ["office", "school"], specs: { pages: 200 } },
  { _id: 7, name: "Gel Pen", price: 20, stock: 900, category: "Stationery", tags: ["office", "school"], specs: { colour: "blue" } },
  { _id: 8, name: "Gift Card", price: 500, stock: 100, tags: [] },
]);

db.customers.insertMany([
  { _id: 1, name: "Asha Patel", email: "asha@example.com", addresses: [{ type: "home", city: "Surat" }, { type: "office", city: "Mumbai" }] },
  { _id: 2, name: "Ravi Kumar", email: "ravi@example.com", addresses: [{ type: "home", city: "Mumbai" }] },
  { _id: 3, name: "Meera Shah", email: "meera@example.com", addresses: [{ type: "home", city: "Surat" }] },
  { _id: 4, name: "John Mathew", email: "john@example.com", addresses: [] },
]);

// The same seven orders as in shop.sql. The items are inside each order.
const item = (productId, name, category, quantity, unitPrice) => ({ productId, name, category, quantity, unitPrice });

db.orders.insertMany([
  { _id: 1, customerId: 1, status: "shipped", createdAt: ISODate("2027-01-06T04:30:00Z"), items: [item(1, "Desk Lamp", "Lighting", 2, 899), item(6, "Notebook", "Stationery", 10, 60)] },
  { _id: 2, customerId: 2, status: "paid", createdAt: ISODate("2027-01-07T07:00:00Z"), items: [item(3, "Office Chair", "Furniture", 1, 5499)] },
  { _id: 3, customerId: 1, status: "paid", createdAt: ISODate("2027-01-15T03:45:00Z"), items: [item(7, "Gel Pen", "Stationery", 20, 20), item(6, "Notebook", "Stationery", 5, 60)] },
  { _id: 4, customerId: 3, status: "cancelled", createdAt: ISODate("2027-01-16T13:15:00Z"), items: [item(4, "Study Table", "Furniture", 1, 7999)] },
  { _id: 5, customerId: 5, status: "shipped", createdAt: ISODate("2027-01-20T05:30:00Z"), items: [item(1, "Desk Lamp", "Lighting", 1, 849), item(2, "Floor Lamp", "Lighting", 1, 2499)] },
  { _id: 6, customerId: 2, status: "pending", createdAt: ISODate("2027-02-02T10:50:00Z"), items: [item(6, "Notebook", "Stationery", 3, 60)] },
  { _id: 7, customerId: 3, status: "paid", createdAt: ISODate("2027-02-03T02:35:00Z"), items: [item(3, "Office Chair", "Furniture", 2, 5299)] },
]);

print(`Loaded ${db.products.countDocuments()} products and ${db.customers.countDocuments()} customers`);
