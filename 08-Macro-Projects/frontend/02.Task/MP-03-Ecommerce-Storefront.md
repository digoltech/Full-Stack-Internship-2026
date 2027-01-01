# Macro Project 3: E-commerce Storefront with Admin Panel

## Goal
Build a full-featured e-commerce storefront with product listings, cart, checkout, and an admin panel to manage products, orders, and users. Support payments via Stripe.

## Tech Stack
- Frontend: React + TypeScript + Tailwind + React Router + TanStack Query + React Hook Form + Zod + Stripe.js
- Backend: Node.js + Express + TypeScript + PostgreSQL + Prisma ORM + JWT + Stripe + Multer (images) + Sharp (resize)
- Deployment: Docker + Docker Compose; backend on Render, frontend on Vercel/Netlify; images on Cloudinary or local uploads

## Architecture
```
Frontend
├── src/
│   ├── components/
│   │   ├── ProductCard.tsx
│   │   ├── Cart.tsx
│   │   ├── CheckoutForm.tsx
│   │   └── Admin/
│   ├── features/
│   │   ├── products/
│   │   ├── cart/
│   │   ├── orders/
│   │   └── admin/
│   ├── lib/
│   │   ├── api.ts
│   │   └── stripe.ts
│   └── pages/
│       ├── Shop.tsx
│       ├── Product.tsx
│       ├── CartPage.tsx
│       ├── Checkout.tsx
│       └── Admin/

Backend
├── src/
│   ├── controllers/
│   │   ├── products.ts
│   │   ├── carts.ts
│   │   ├── orders.ts
│   │   └── admin/
│   ├── middlewares/
│   │   ├── auth.ts
│   │   └── admin.ts
│   ├── models/
│   ├── routes/
│   │   ├── products.ts
│   │   ├── carts.ts
│   │   ├── orders.ts
│   │   ├── auth.ts
│   │   └── admin/
│   ├── services/
│   │   ├── products.ts
│   │   ├── images.ts
│   │   └── stripe.ts
│   ├── uploads/
│   ├── prisma/
│   │   └── schema.prisma
│   └── app.ts
├── package.json
└── .env
```

## Acceptance Criteria
- Product catalog: list, filter by category, search by name/description.
- Product detail page: images, price, description, add to cart.
- Cart: add/remove items, update quantity, persist in localStorage.
- Checkout: form collects shipping/billing; Stripe payment intent created.
- Orders: user can view order history; admin can list all orders.
- Admin panel: CRUD products, view orders, update order status.
- Image upload: admin can upload product images; backend resizes and stores.
- Authentication: signup/login with email/password; protected routes.
- Responsive: works on mobile and desktop.
- Tests: unit tests for services; integration tests for key flows.

## Starter (optional)
```bash
# Frontend
npx degit remix-vite/react-ts my-ecommerce-frontend
cd my-ecommerce-frontend
npm install @tanstack/react-query react-router-dom axios react-hook-form zod @stripe/stripe-js
npm run dev

# Backend
mkdir my-ecommerce-backend && cd my-ecommerce-backend
npm init -y
npm install express jsonwebtoken bcrypt prisma @prisma/client cors helmet multer sharp stripe cors express-rate-limit swagger-ui-express
npx prisma init
npm install -D typescript ts-node nodemon @types/node
```

## Hints
- Use Prisma for schema and relations (Product, Category, Cart, Order, User).
- Implement cart in localStorage; sync with backend on checkout.
- Use Stripe test keys; create payment intent on `/create-payment-intent`.
- Add image upload middleware with `multer` and `sharp`.
- Write tests with Vitest + Supertest.

## Stretch Goals
- Discount codes and coupons.
- Product variants (size/color).
- Email notifications (order confirmations).
- Admin analytics dashboard.
