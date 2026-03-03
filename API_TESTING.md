# API Testing Documentation

Base URL:
http://localhost:3000/api/orders

---

## 1️⃣ Create Order

### Endpoint
POST /api/orders/create

### Headers
Content-Type: application/json

### Request Body
```json
{
  "customerName": "Durai Raja",
  "items": [
    {
      "productName": "Laptop",
      "quantity": 1,
      "price": 50000
    },
    {
      "productName": "Mouse",
      "quantity": 2,
      "price": 800
    }
  ]
}
```

### Success Response (201)
```json
{
  "success": true,
  "data": {
    "orderId": "uuid-value",
    "customerName": "Durai Raja",
    "items": [
      {
        "productName": "Laptop",
        "quantity": 1,
        "price": 50000
      },
      {
        "productName": "Mouse",
        "quantity": 2,
        "price": 800
      }
    ],
    "totalAmount": 51600,
    "status": "PENDING",
    "createdAt": "timestamp",
    "updatedAt": "timestamp"
  }
}
```

---

## 2️⃣ Get Order by ID

### Endpoint
GET /api/orders/{orderId}

### Success Response (200)
```json
{
  "success": true,
  "data": {
    "orderId": "uuid-value",
    "customerName": "Durai Raja",
    "items": [...],
    "totalAmount": 51600,
    "status": "PENDING",
    "createdAt": "timestamp",
    "updatedAt": "timestamp"
  }
}
```

### Error Response (404)
```json
{
  "success": false,
  "error": "Order not found"
}
```

---

## 3️⃣ Update Order Status

### Endpoint
PATCH /api/orders/{orderId}/status

### Request Body
```json
{
  "status": "SHIPPED"
}
```

### Success Response (200)
```json
{
  "success": true,
  "data": {
    "orderId": "uuid-value",
    "status": "SHIPPED",
    "updatedAt": "timestamp"
  }
}
```

### Invalid Transition (400)
```json
{
  "success": false,
  "error": "Invalid status transition"
}
```

---

## 4️⃣ List Orders

### Endpoint
GET /api/orders?status=PENDING&page=1&limit=5

### Success Response (200)
```json
{
  "success": true,
  "orders": [...],
  "total": 15
}
```

---

## 5️⃣ Cancel Order

### Endpoint
PATCH /api/orders/{orderId}/cancel

### Success Response (200)
```json
{
  "success": true,
  "data": {
    "orderId": "uuid-value",
    "status": "CANCELLED"
  }
}
```

### Error (400)
```json
{
  "success": false,
  "error": "Only PENDING orders can be cancelled"
}
```

---

## Background Job

Every 5 minutes:
- Automatically updates PENDING → PROCESSING
- Bulk update operation
- Logged in server logs