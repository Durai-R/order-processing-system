# Order Processing System – Backend

## Overview

This project implements a backend Order Processing System for an e-commerce platform.

It allows customers to:
- Create orders with multiple items
- Retrieve order details by order ID
- Update order status with controlled transitions
- List orders with filtering and pagination
- Cancel orders (only when in PENDING state)
- Automatically update PENDING orders to PROCESSING every 5 minutes via a background job

The implementation focuses on clean architecture and production-level design principles.

---

## Architecture

The application follows a layered architecture:

Controller → Service → Repository → Database (MongoDB)

### Layers

- **Controller** – Handles HTTP requests and responses.
- **Service** – Contains business rules and domain logic.
- **Repository** – Abstracts database operations.
- **Model** – Defines MongoDB schemas and indexes.
- **Middleware** – Handles validation and centralized error handling.
- **Jobs** – Handles scheduled background processing.

---

## Core Features

### 1. Create Order
- Accept multiple items
- Validate input
- Calculate totalAmount server-side
- Generate UUID-based `orderId`
- Default status: `PENDING`

### 2. Retrieve Order
Fetch order by `orderId`.

### 3. Update Order Status
Allowed statuses:
- PENDING
- PROCESSING
- SHIPPED
- DELIVERED
- CANCELLED

Status transitions are validated using a transition map.

### 4. List Orders
- Supports filtering by status
- Pagination support
- Sorted by newest orders first

### 5. Cancel Order
Allowed only when status is `PENDING`.

### 6. Background Job
Runs every 5 minutes:
- Updates all PENDING orders to PROCESSING
- Uses efficient bulk update
- Logs execution
- Idempotent design

Cron expression:
```
*/5 * * * *
```

---

## Production Considerations

- Layered clean architecture
- Repository pattern
- UUID external identifiers
- MongoDB indexing (`orderId`, `status`)
- Bulk updates for performance
- Centralized error handling
- Structured logging (Winston)
- HTTP logging (Morgan)
- Helmet security headers
- CORS configuration
- Rate limiting
- Health check endpoint
- Graceful shutdown support

---

## Setup Instructions

### Install Dependencies
```
npm install
```

### Create `.env`
```
PORT=3000
MONGO_URI=mongodb://localhost:27017/order-system
NODE_ENV=development
```

### Start Server
```
npm start
```

---

## AI Usage Explanation

AI tools (ChatGPT and Cursor AI) were used for:

---

## Areas Where AI Was Used

- Designing initial folder structure  
- Suggesting repository pattern implementation  
- Structuring logging with Winston  
- Drafting cron job implementation  
- Improving validation middleware  
- Designing status transition map  
- Suggesting indexing strategy  
- Reviewing pagination logic  
- Refining error handling structure  

---

## Issues Identified in AI-Generated Suggestions

1. Status values were initially implemented as plain strings instead of centralized constants.  
2. Duplicate error logging was suggested in both controllers and middleware.  
3. Cron job was missing proper async/await handling.  
4. Missing validation for invalid status values.  
5. No safeguard on pagination limits (risk of excessive memory usage).  
6. Hardcoded enum values in schema instead of using shared constants.  
7. Missing compound index for optimized filtering and sorting.  
8. No protection against overlapping cron executions.  
9. Missing graceful shutdown handling.  
10. Service-level validation mixed HTTP concerns (violating separation of concerns).  
11. Missing idempotency consideration for background job.  
12. Suggested manual DB index creation instead of schema-based version-controlled indexing.

---

## Corrections and Improvements Made

- Introduced centralized `ORDER_STATUS` constants.  
- Enforced status transitions using a transition map.  
- Removed duplicate logging from controllers.  
- Centralized error handling in middleware.  
- Added async/await handling in cron job.  
- Implemented pagination safety limits.  
- Added compound MongoDB index (`status + createdAt`).  
- Ensured cron job bulk update is idempotent.  
- Added validation middleware for request payloads.  
- Implemented graceful shutdown handling.  
- Ensured repository layer cleanly separates DB logic.  
- Refactored schema to avoid duplicated indexes.  
- Verified concurrency safety for status updates.  

---


## Conclusion

This implementation fulfills all specified functional requirements while adhering to clean architecture and production-level backend design principles.

Although AI tools were used during development, all architectural decisions and refinements were carefully reviewed and validated to ensure correctness, maintainability, and scalability.

For complete endpoint details, request payloads, and response structures, please refer to the `API_TESTING.md` file.