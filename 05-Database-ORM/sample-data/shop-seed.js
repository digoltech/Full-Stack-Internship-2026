// The same shop as shop.sql, for Prisma. Copy it to prisma/seed.js, then run: npx prisma db seed
// It deletes the existing data first. Use it only on a practice database.
import { prisma } from "../db.js";

await prisma.$executeRaw`
  TRUNCATE order_items, orders, products, categories, customers RESTART IDENTITY CASCADE
`;

await prisma.customer.createMany({
  data: [
    { name: "Asha Patel", email: "asha@example.com", city: "Surat" },
    { name: "Ravi Kumar", email: "ravi@example.com", city: "Mumbai" },
    { name: "Meera Shah", email: "meera@example.com", city: "Surat" },
    { name: "John Mathew", email: "john@example.com", city: "Kochi" },
    { name: "Fatima Khan", email: "fatima@example.com", city: "Mumbai" },
    { name: "Vikram Singh", email: "vikram@example.com" },
  ],
});

await prisma.category.createMany({
  data: [{ name: "Lighting" }, { name: "Furniture" }, { name: "Stationery" }, { name: "Garden" }],
});

await prisma.product.createMany({
  data: [
    { name: "Desk Lamp", price: 899, stock: 25, categoryId: 1 },
    { name: "Floor Lamp", price: 2499, stock: 8, categoryId: 1 },
    { name: "Office Chair", price: 5499, stock: 5, categoryId: 2 },
    { name: "Study Table", price: 7999, stock: 3, categoryId: 2 },
    { name: "Bookshelf", price: 3499, stock: 0, categoryId: 2 },
    { name: "Notebook", price: 60, stock: 500, categoryId: 3 },
    { name: "Gel Pen", price: 20, stock: 900, categoryId: 3 },
    { name: "Gift Card", price: 500, stock: 100 },
  ],
});

// [customerId, status, date, [[productId, quantity, unitPrice], ...]]
const orders = [
  [1, "shipped", "2027-01-06T10:00+05:30", [[1, 2, 899], [6, 10, 60]]],
  [2, "paid", "2027-01-07T12:30+05:30", [[3, 1, 5499]]],
  [1, "paid", "2027-01-15T09:15+05:30", [[7, 20, 20], [6, 5, 60]]],
  [3, "cancelled", "2027-01-16T18:45+05:30", [[4, 1, 7999]]],
  [5, "shipped", "2027-01-20T11:00+05:30", [[1, 1, 849], [2, 1, 2499]]],
  [2, "pending", "2027-02-02T16:20+05:30", [[6, 3, 60]]],
  [3, "paid", "2027-02-03T08:05+05:30", [[3, 2, 5299]]],
];

for (const [customerId, status, date, items] of orders) {
  await prisma.order.create({
    data: {
      customerId,
      status,
      createdAt: new Date(date),
      items: {
        create: items.map(([productId, quantity, unitPrice]) => ({ productId, quantity, unitPrice })),
      },
    },
  });
}

console.log(`Seeded ${await prisma.product.count()} products and ${await prisma.order.count()} orders`);
await prisma.$disconnect();
