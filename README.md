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

### Challenge 3: Discount Coupons

**Backend:** Add discount coupon support to the order endpoint:
- `SAVE10` → 10% discount on the total price
- `SAVE20` → 20% discount on the total price
- Invalid codes should return an error

**Frontend:** Add a coupon code input field to the order form that sends the code with the order request.

> 💡 Look at `OrderController.java` / `OrderService.java` and `OrderForm.jsx`.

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

### Order Request Schema

```json
{
  "productId": 1,
  "quantity": 2,
  "discountCode": "SAVE10"
}
```

### Order Response Schema

```json
{
  "id": 1,
  "productId": 1,
  "quantity": 2,
  "totalPrice": 143.98,
  "discountCode": "SAVE10",
  "status": "CONFIRMED",
  "createdAt": "2024-01-15T10:30:00"
}
```
