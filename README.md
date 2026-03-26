# Fullstack E-Commerce Challenge

A monorepo containing a **Spring Boot** backend and a **React** frontend for a simple e-commerce store.

## Project Structure

```
fullstack-test/
├── backend/    # Spring Boot REST API (Java 17, Maven, H2 Database)
└── frontend/   # React app (Vite, JavaScript)
```

## Getting Started

### Prerequisites
- Java 17+
- Maven 3.8+
- Node.js 18+
- npm 9+

### Backend

```bash
cd backend
mvn spring-boot:run
```

The API will start on **http://localhost:8080**. An in-memory H2 database is pre-seeded with sample products.

You can access the H2 console at **http://localhost:8080/h2-console** (JDBC URL: `jdbc:h2:mem:ecommerce`).

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will start on **http://localhost:5173**.

---

## Challenges

Complete the following three challenges. Each builds on the previous one.

### Challenge 1: Product Listing API & UI

**Backend:** Create a `GET /api/products` endpoint that returns all products from the database.

**Frontend:** Fetch the products from the API and display them as a list showing:
- Product image
- Product name
- Listing price

The list should be **sortable** by name and price.

> 💡 The `Product` entity and `ProductRepository` are already set up. Look at `ProductController.java` and `ProductList.jsx`.

---

### Challenge 2: Order Placement

**Backend:** Create a `POST /api/orders` endpoint that:
- Receives an order (product ID, quantity)
- Validates the product exists and has sufficient stock
- Reduces the available quantity
- Stores the order and returns it

**Frontend:** Allow users to:
- Select a product and specify a quantity
- Submit the order via the API
- Show a confirmation or error message

> 💡 The `Order` entity and `OrderRepository` are already set up. Look at `OrderController.java` and `OrderForm.jsx`.

---

### Challenge 3: Shopping Cart with Coupons ⭐ (Hard)

Refactor the single-item order flow into a full **shopping cart** that supports multiple products and discount coupons.

**Backend:**
- Create a new `OrderItem` entity with a `@ManyToOne` relationship to `Order` (fields: `id`, `productId`, `quantity`, `unitPrice`)
- Refactor `Order` to hold a list of `OrderItem`s instead of a single `productId`/`quantity`
- Update the `POST /api/orders` endpoint to accept a cart (list of items + optional discount code)
- Validate stock for **every** item in the cart and reduce quantities transactionally
- Apply coupon codes to the **total cart price**:
  - `SAVE10` → 10% off
  - `SAVE20` → 20% off
  - Invalid codes should return an error

**Frontend:**
- Add an "Add to Cart" button to each product (instead of click-to-select)
- Build a cart summary component showing all items, quantities, and subtotals
- Allow changing quantity or removing items from the cart
- Add a discount code input field
- Submit the entire cart as one order

> 💡 You'll need to create `OrderItem.java`, an `OrderItemRepository`, refactor `Order.java`, update `OrderRequest.java`, and build a `Cart.jsx` component. The existing `OrderForm.jsx` has some scaffolding you can build on.

---

## API Reference

| Method | Endpoint         | Description          |
|--------|-----------------|----------------------|
| GET    | /api/products    | List all products    |
| POST   | /api/orders      | Place a new order    |

### Product Schema

```json
{
  "id": 1,
  "name": "Wireless Headphones",
  "imageUrl": "https://images.unsplash.com/...",
  "internalPrice": 45.00,
  "listingPrice": 79.99,
  "availableQuantity": 25
}
```

### Order Request Schema (Challenge 2 — single item)

```json
{
  "productId": 1,
  "quantity": 2
}
```

### Order Request Schema (Challenge 3 — cart with coupon)

```json
{
  "items": [
    { "productId": 1, "quantity": 2 },
    { "productId": 3, "quantity": 1 }
  ],
  "discountCode": "SAVE10"
}
```

### Order Response Schema

```json
{
  "id": 1,
  "totalPrice": 243.97,
  "discountCode": "SAVE10",
  "status": "CONFIRMED",
  "createdAt": "2024-01-15T10:30:00",
  "items": [
    { "id": 1, "productId": 1, "quantity": 2, "unitPrice": 79.99 },
    { "id": 2, "productId": 3, "quantity": 1, "unitPrice": 129.99 }
  ]
}
```
