# TShop10 Mongo Backend

TShop10 Mongo is an e-commerce backend API built with Node.js, Express.js, MongoDB, and Mongoose. It provides API modules for authentication, users, categories, products, coupons, carts, and orders, with JWT-based role authorization for protected actions.

## Features

- User registration, email confirmation, login, password reset code, and password reset
- JWT authentication and role-based authorization middleware
- User listing endpoint
- Category create, list, active list, details, update, and delete endpoints
- Product create, list, active list, details, and delete endpoints
- Product image uploads with Multer and Cloudinary
- Coupon create and list endpoints
- Cart add endpoint
- Order creation from cart with stock checks and optional coupon usage
- MongoDB models for users, categories, products, coupons, carts, and orders
- Email sending with Nodemailer

## Technologies Used

- Node.js
- Express.js 5
- MongoDB
- Mongoose
- JSON Web Token
- bcryptjs
- Joi
- Multer
- Cloudinary
- Nodemailer
- nanoid
- slugify / slug
- dotenv
- cors
- nodemon

## Project Structure

```text
.
|-- DB
|   |-- connection.js
|   `-- models
|       |-- cart.js
|       |-- category.js
|       |-- coupon.js
|       |-- order.js
|       |-- product.js
|       `-- userModel.js
|-- SRC
|   |-- app.router.js
|   |-- middleware
|   |   `-- auth.middleware.js
|   |-- modules
|   |   |-- auth
|   |   |-- cart
|   |   |-- categoryModel
|   |   |-- coupon
|   |   |-- productModel
|   |   `-- userModule
|   |-- order
|   `-- utilis
|       |-- cloudinary.js
|       |-- multer.js
|       `-- sendEmail.js
|-- docs
|   |-- API_DOCUMENTATION.md
|   `-- postman
|       `-- e-comarce.postman_collection.json
|-- index.js
|-- package.json
`-- package-lock.json
```

## API Modules

The app mounts these route groups:

| Module | Base Path | Notes |
| --- | --- | --- |
| Health check | `/` | Returns a success response |
| Auth | `/auth` | Register, confirm email, login, send reset code, reset password |
| Users | `/users` | User listing |
| Categories | `/categores` | Category management and active category listing |
| Products | `/products` | Product management, active products, image upload support |
| Coupons | `/coupons` | Coupon creation and listing |
| Cart | `/carts` | Add products to cart |
| Orders | `/orders` | Create order from cart |

For full endpoint details, see the API documentation files below.

## API Documentation

- Markdown documentation: [`docs/API_DOCUMENTATION.md`](docs/API_DOCUMENTATION.md)
- Postman collection: [`docs/postman/e-comarce.postman_collection.json`](docs/postman/e-comarce.postman_collection.json)

### Importing the Postman Collection

1. Open Postman.
2. Click **Import**.
3. Select the file `docs/postman/e-comarce.postman_collection.json`.
4. Configure the request base URL and any required headers, such as the JWT `token` header, before testing protected routes.

## Installation

1. Clone the repository.

```bash
git clone <repository-url>
cd tshop10_mongo
```

2. Install dependencies.

```bash
npm install
```

3. Create a local environment file.

```bash
cp .env.example .env
```

4. Update `.env` with your local MongoDB, JWT, email, and Cloudinary configuration.

> Do not push `.env` to GitHub. It contains private secrets and is already ignored by `.gitignore`.

## Environment Variables

The project reads the following variables from `.env`:

| Variable | Description |
| --- | --- |
| `PORT` | Server port. Defaults to `3000` when not provided. |
| `DB` | MongoDB connection string used by Mongoose. |
| `TOKENSIG` | Secret used to sign and verify JWT tokens. |
| `SALT` | bcrypt salt rounds used when hashing passwords. |
| `nodeMailerEmail` | Gmail/Nodemailer account email used for outgoing emails. |
| `nodeMailerPassword` | Gmail/Nodemailer app password or SMTP password. |
| `cloud_name` | Cloudinary cloud name. |
| `api_key` | Cloudinary API key. |
| `api_secret` | Cloudinary API secret. |

See `.env.example` for safe placeholder values.

## Running the Project

Start the server in production mode:

```bash
npm start
```

Start the server in development mode with Nodemon:

```bash
npm run dev
```

The server listens on the configured `PORT` value, or `3000` by default.

## Package Scripts

| Script | Command | Description |
| --- | --- | --- |
| `npm start` | `node index.js` | Starts the API server. |
| `npm run dev` | `nodemon index.js` | Starts the API server with auto-reload. |
| `npm test` | `echo "Error: no test specified" && exit 1` | Placeholder test script. |

## Developer Notes

- This project uses ES modules (`"type": "module"` in `package.json`).
- Protected routes expect a JWT in the request headers using the header name `token`.
- Some routes are restricted by role, usually `admin`.
- Product creation expects image upload fields named `mainImg` and optionally `subImgs`.
- Keep secrets in `.env` only and update `.env.example` with placeholders whenever new environment variables are added.
- The mounted category path is currently `/categores`, matching the existing source code.
