# E-Commerce API Documentation

## Base URL

```http
http://localhost:3000
```

## Authentication

Some routes require a token header.

```http
token: <JWT_TOKEN>
```

> In Postman, the token value is saved as `{{vault:json-web-token}}`.

---

# Auth APIs

## 1. Register User

```http
GET /auth/register
```

### Description

Registers a new user account.

### Request Body

The exported Postman request does not include a URL or body for this endpoint, so this section should be completed from your backend route.

### Example Response

```json
{
  "message": "User registered successfully"
}
```

### Notes

Update this endpoint in Postman with the correct method, URL, and request body before final submission.

---

## 2. Login User

```http
GET /auth/login
```

### Description

Logs in an existing user and returns an authentication token.

### Request Body

The exported Postman request does not include a URL or body for this endpoint.

### Example Response

```json
{
  "message": "Login successful",
  "token": "JWT_TOKEN_HERE"
}
```

### Notes

Usually, login APIs use `POST`, not `GET`. Check your backend route and update this request if needed.

---

## 3. Send Reset Password Code

```http
GET /auth/login/sentCode_resetPassword
```

### Description

Sends a password reset verification code to the user's email.

### Request Body

The exported Postman request does not include a URL or body for this endpoint.

### Example Response

```json
{
  "message": "Reset code sent successfully"
}
```

### Notes

Update the exact URL from your backend route.

---

## 4. Reset Password

```http
PATCH /auth/login/resetPassword
```

### Description

Resets the user's password using an email, a new password, and a verification code.

### Request Body

```json
{
  "email": "hamoud76119@gmail.com",
  "newPassword": "1234566",
  "code": "78bc"
}
```

### Example Response

```json
{
  "message": "Password reset successfully"
}
```

---

# Users APIs

## 1. Get Users

```http
GET /users
```

### Description

Returns the list of users in the system.

### Request Body

No request body is required.

### Example Response

```json
{
  "users": []
}
```

### Notes

The exported Postman request does not include the exact URL. Add the real backend URL if it is different.

---

# Products APIs

## 1. Create Product

```http
POST /products
```

### Description

Creates a new product with product information and images.

### Headers

```http
token: <JWT_TOKEN>
Content-Type: multipart/form-data
```

### Request Body

This endpoint uses `form-data`.

| Field | Type | Example | Description |
|---|---|---|---|
| `name` | Text | `product 3` | Product name |
| `mainImg` | File | image file | Main product image |
| `subImgs` | File[] | multiple image files | Additional product images |
| `categoryId` | Text | `681d2094a101f21d9cce4f22` | Category ID |
| `discription` | Text | `this is product one` | Product description |
| `price` | Text/Number | `1500` | Product price |

### Example Response

```json
{
  "message": "Product created successfully"
}
```

### Notes

The field name `discription` appears in the Postman collection. If your backend uses this exact spelling, keep it. If not, rename it to `description`.

---

## 2. Get Products

```http
GET /products
```

### Description

Returns all products.

### Request Body

No request body is required.

### Example Response

```json
{
  "products": []
}
```

### Notes

The exported Postman request does not include the exact URL. Add the real backend URL if it is different.

---

## 3. Get Active Products

```http
GET /products/active
```

### Description

Returns only active products.

### Request Body

No request body is required.

### Example Response

```json
{
  "products": []
}
```

### Notes

The exported Postman request does not include the exact URL, so this path is written based on the request name.

---

## 4. Get Product Details

```http
GET /products/:productId
```

### Description

Returns details for a single product by product ID.

### Path Parameters

| Parameter | Type | Description |
|---|---|---|
| `productId` | String | The ID of the product |

### Example Request

```http
GET /products/681fa7d43084fd7b3459cce6
```

### Example Response

```json
{
  "product": {}
}
```

### Notes

The exported Postman request does not include the exact URL, so this path is written based on the request name.

---

## 5. Delete Product

```http
DELETE /products/:productId
```

### Description

Deletes a product by product ID.

### Path Parameters

| Parameter | Type | Description |
|---|---|---|
| `productId` | String | The ID of the product to delete |

### Example Request

```http
DELETE /products/681fa7d43084fd7b3459cce6
```

### Example Response

```json
{
  "message": "Product deleted successfully"
}
```

---

# Category APIs

> In the Postman collection, the folder is named `ctaegory` and the route is written as `/categores`. If this is a typo, consider renaming it to `/categories`.

## 1. Create Category

```http
POST /categores
```

### Description

Creates a new product category.

### Headers

```http
token: <JWT_TOKEN>
Content-Type: application/json
```

### Request Body

```json
{
  "name": "cat3 3"
}
```

### Example Response

```json
{
  "message": "Category created successfully"
}
```

---

## 2. Get Categories

```http
GET /categores
```

### Description

Returns all categories.

### Headers

```http
token: <JWT_TOKEN>
```

### Request Body

No request body is required.

### Example Response

```json
{
  "categories": []
}
```

---

## 3. Get Active Categories

```http
GET /categores/active
```

### Description

Returns only active categories.

### Request Body

No request body is required.

### Example Response

```json
{
  "categories": []
}
```

---

## 4. Get Category Details

```http
GET /categores/:categoryId
```

### Description

Returns details for a single category.

### Path Parameters

| Parameter | Type | Description |
|---|---|---|
| `categoryId` | String | The ID of the category |

### Example Response

```json
{
  "category": {}
}
```

### Notes

The exported Postman request uses `GET /categores` for this request, so add the category ID if your backend expects details by ID.

---

## 5. Update Category

```http
PUT /categores/:categoryId
```

### Description

Updates category information by category ID.

### Headers

```http
token: <JWT_TOKEN>
Content-Type: application/json
```

### Path Parameters

| Parameter | Type | Description |
|---|---|---|
| `categoryId` | String | The ID of the category to update |

### Example Request

```http
PUT /categores/681d35caf8892d991ce2772e
```

### Request Body

```json
{
  "name": "cat3 33"
}
```

### Example Response

```json
{
  "message": "Category updated successfully"
}
```

---

## 6. Delete Category

```http
DELETE /categores/:categoryId
```

### Description

Deletes a category by category ID.

### Headers

```http
token: <JWT_TOKEN>
```

### Path Parameters

| Parameter | Type | Description |
|---|---|---|
| `categoryId` | String | The ID of the category to delete |

### Example Request

```http
DELETE /categores/681d193361180533c3943f33
```

### Example Response

```json
{
  "message": "Category deleted successfully"
}
```

---

# Coupons APIs

## 1. Create Coupon

```http
POST /coupons
```

### Description

Creates a new discount coupon.

### Headers

```http
Content-Type: application/json
```

### Request Body

```json
{
  "name": "coupon1",
  "amount": 1000,
  "expireDate": "03/25/2025"
}
```

### Example Response

```json
{
  "message": "Coupon created successfully"
}
```

---

## 2. Get Coupons

```http
GET /coupons
```

### Description

Returns all available coupons.

### Request Body

No request body is required.

### Example Response

```json
{
  "coupons": []
}
```

### Notes

The exported Postman request does not include the exact URL. Add the real backend URL if it is different.

---

# Carts APIs

## 1. Add To Cart

```http
POST /carts
```

### Description

Adds a product to the user's cart.

### Request Body

The exported Postman request does not include the exact URL or request body.

### Example Request Body

```json
{
  "productId": "PRODUCT_ID",
  "quantity": 1
}
```

### Example Response

```json
{
  "message": "Product added to cart successfully"
}
```

### Notes

In the exported Postman collection, this request is saved as `GET` with an empty URL. Usually, adding to cart uses `POST`. Check your backend route and update this endpoint if needed.

---

# Orders APIs

## 1. Create Order

```http
POST /orders
```

### Description

Creates a new order for the authenticated user. If a coupon is provided, it can be applied to the order.

### Headers

```http
token: <JWT_TOKEN>
Content-Type: application/json
```

### Request Body

```json
{
  "couponName": "coupon3"
}
```

### Example Response

```json
{
  "message": "Order created successfully"
}
```

---

# General Error Responses

## Validation Error

```json
{
  "message": "Validation error"
}
```

## Unauthorized

```json
{
  "message": "Unauthorized"
}
```

## Not Found

```json
{
  "message": "Resource not found"
}
```

## Server Error

```json
{
  "message": "Internal server error"
}
```

---

# Important Notes Before Uploading to GitHub

- Complete all Postman requests that currently have empty URLs.
- Add example success responses from your real API after testing with Postman.
- Do not upload `.env` to GitHub.
- Add `.env.example` instead.
- Keep the exported Postman collection inside the `docs/` folder.
