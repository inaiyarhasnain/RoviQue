# RoviQue Backend

RoviQue is a beginner-friendly Spring Boot microservices backend. The API Gateway is the only service a frontend should call. Eureka helps the Gateway and the services find one another.

## Services

| Service | Local port | Job |
| --- | ---: | --- |
| Eureka Server | 8761 | Registers and discovers services (kept in your separate folder) |
| API Gateway | 8080 | Single entry point for frontend requests |
| Product | 8081 | Products, categories, brands, and image uploads |
| Cart | 8082 | Each user's cart |
| Order | 8083 | Orders created from carts |
| Payment | 8084 | Stripe checkout and webhooks |
| Auth | 8085 | Registration, login, JWTs, and refresh tokens |

## First local run

1. Install Java 21 and MySQL, then create/start your MySQL server.
2. Start your already-created Eureka Server on port `8761`.
3. Create the five databases (`auth_db`, `product_db`, `cart_db`, `order_db`, and `payment_db`) yourself, or leave the local JDBC defaults to create them on first run.
4. Copy the variable names from `.env.example` into private IDE run configurations. Set the same `AUTH_JWT_SECRET` for every service. Never commit the values.
5. For local HTTP development, set `AUTH_REFRESH_COOKIE_SECURE=false`; use `true` with HTTPS after deployment.
6. In six PowerShell terminals, start services in this order: Auth, Product, Cart, Order, Payment, then API Gateway. From each service folder run `./mvnw.cmd spring-boot:run`.
7. Open `http://localhost:8761` and confirm every service is registered. Then use the Gateway URL `http://localhost:8080`; do not call service ports from a frontend.

## How requests travel

`Frontend -> API Gateway:8080 -> Eureka lookup -> matching service -> MySQL/S3/Stripe`

The Gateway uses `lb://service-name` routes, so it discovers live service instances through Eureka instead of storing localhost addresses. The Cart, Order, and Payment services use the same discovery mechanism for their internal Feign calls.

## Deployment checklist

1. Put only the Gateway behind your public HTTPS domain. Keep Eureka, databases, and individual service ports private.
2. Use a managed secret store or your host's secret variables for passwords, JWT key, Stripe keys, and AWS credentials.
3. Set `EUREKA_SERVER_URL` to the internal Eureka URL. Set `ROVIQUE_CORS_ALLOWED_ORIGINS` to your real frontend URL.
4. Set each `*_JPA_DDL_AUTO=validate` once your database schema is stable; use proper migrations before production.
5. Use an IAM role (not long-lived access keys) for Product's S3 access and configure Stripe webhooks to `https://your-domain/api/v1/payment/webhook`.
6. Change `AUTH_REFRESH_COOKIE_SECURE=true` when HTTPS is enabled.

Read [SECRETS.md](SECRETS.md) before adding credentials and [product/AUTHENTICATION.md](product/AUTHENTICATION.md) for endpoint/security details.
