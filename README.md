# RoviQue — Full-Stack Microservices E-Commerce Platform

**RoviQue** is a full-stack e-commerce application built with **Java Spring Boot microservices** (Eureka, API Gateway, Spring Security + JWT, Kafka, Redis, MySQL, Stripe, AWS S3) on the backend and **Angular 22 + TypeScript** on the frontend.

---

## Architecture Overview

```text
Angular 22 Frontend (http://localhost:4200)
        │
        │  (/api/** proxied via proxy.conf.json)
        ▼
API Gateway (Port 8080, Spring Cloud Gateway WebFlux + Global JWT Filter + CORS)
        │
        ├──► Eureka Service Discovery (Port 8761)
        │
        ├──► Auth Service (Port 8082, Spring Security + HS256 JWT + MySQL)
        ├──► Product Service (Port 8081, Catalog, Categories, Brands, AWS S3)
        ├──► Cart Service (Port 8083, X-CART-ID Session Cart + MySQL)
        ├──► Order Service (Port 8084, Feign + Order Placement + MySQL)
        ├──► Payment Service (Port 8085, Stripe Checkout + Kafka Events)
        └──► Kafka Order & Notification Services (Async Event Consumers + Redis)
```

---

## Repository Structure

- **`RoviQue-Backend/`** — Spring Boot microservices:
  - `eureka-server` (`8761`) — Service registry and discovery
  - `api-gateway` (`8080`) — Single entry point, WebFlux routing, global JWT verification (`JwtAuthenticationFilter`), and CORS
  - `auth` (`8082`, `AUTHSERVICEAPP`) — Customer & Store signup (`ROLE_CUSTOMER` / `ROLE_STORE`), login, JWT issuance, and user lookup
  - `product` (`8081`) — Categories, product search, store product creation, and S3 brand image uploads
  - `cart` (`8083`) — Cart management via `X-CART-ID`
  - `order` (`8084`) — Order creation from cart and order completion
  - `payment` (`8085`) — Stripe Checkout session creation and payment success callbacks
  - `kafka-order-service` & `notification-service` — Kafka event consumers for order notifications
- **`RoviQue-Frontend/`** — Angular 22 + TypeScript SPA:
  - **Standalone Components & Signals** (`App`, `NavbarComponent`, `FooterComponent`, `HomeComponent`, `LoginComponent`, `SignupComponent`, `CartComponent`, `WishlistComponent`, `ProfileComponent`, `StoreComponent`, `PaymentSuccessComponent`)
  - **Security & Auth**: Functional `authInterceptor` (`Authorization: Bearer <token>`, `401` auto-logout), `authGuard`, `guestGuard`, and `storeRoleGuard`
  - **Multi-Theme UI**: Default **Cream, Warm Grey & Crisp White** palette with live theme switching (`Cream`, `Grey`, `Forest`) in the top bar
  - **E-Commerce Features**: Responsive header with mobile drawer, inline search, category strip, filter sidebar (category, brand, price), sorting, wishlist, quick-view size modal, and studio SVG product artwork

---

## How It Was Built

### 1. Backend Microservices (`RoviQue-Backend`)
- Each domain is isolated into its own Spring Boot service with its own MySQL schema (`auth_db`, `product_db`, `cart_db`, `order_db`, `payment_db`).
- Services register with **Eureka** (`8761`) and communicate via **Spring Cloud Gateway** (`8080`) and **OpenFeign**.
- **Security**: `auth` issues HS256 JWT tokens containing `sub` (username) and `role` (`ROLE_CUSTOMER` or `ROLE_STORE`). `api-gateway` validates tokens in `JwtAuthenticationFilter` before forwarding requests and injects `X-User-Role`.
- **Event Streaming**: Payment completion publishes order events to **Kafka** for asynchronous notification processing.

### 2. Frontend (`RoviQue-Frontend`)
- Scaffolded with **Angular CLI 22** (`--style=scss`, standalone architecture, `@if`/`@for` control flow).
- `proxy.conf.json` forwards `/api` requests from `http://localhost:4200` to `http://localhost:8080` during development.
- `AuthService` manages JWT persistence (`localStorage` / `sessionStorage`), base64url payload decoding, token expiration timers, and clear error/status feedback for signup, login, logout, and credential mismatches.
- `ThemeService` applies CSS custom properties (`[data-theme="cream" | "slate" | "forest"]`) across all components.

---

## Running Locally

### Prerequisites
- Java 21, Maven, Node.js 20+, MySQL 8+, Redis, and Kafka (for async order events)

### 1. Start Backend Services
Copy variable names from `RoviQue-Backend/.env.example` into your environment/IDE and start services in order:
1. `eureka-server` (`8761`)
2. `auth`, `product`, `cart`, `order`, `payment`
3. `api-gateway` (`8080`)

Example (`auth` in PowerShell):
```powershell
cd RoviQue-Backend\auth
$env:DB_URL="jdbc:mysql://localhost:3306/auth_db?createDatabaseIfNotExist=true"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="<your-mysql-password>"
.\mvnw.cmd spring-boot:run
```

### 2. Start Frontend
```powershell
cd RoviQue-Frontend
npm install
npm start
```
Open **http://localhost:4200/** in your browser.

---

&copy; 2026 RoviQue. All rights reserved.
