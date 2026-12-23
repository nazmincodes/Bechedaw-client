# Bechedaw – Community Buy & Sell Marketplace

Bechedaw is a community-based online marketplace where users can buy and sell pre-owned products. The platform provides a secure and user-friendly environment for buyers, sellers, and administrators.

## Features

### Buyer Features
- User registration and login.
- Browse approved product listings.
- Search products by title and description.
- Filter by category, condition, price, and location.
- Sort products by newest, price, and popularity.
- Paginated product listing.
- View detailed product information.
- Place orders.
- Track order history and status.
- Save and remove favorite products.
- Submit product reviews after successful delivery.
- AI-powered shopping assistant.

### Seller Features
- Apply for a seller account.
- Access the seller dashboard after admin approval.
- Create new product listings.
- View and manage personal listings.
- Edit pending listings.
- Delete product listings.
- View customer orders.
- Update order statuses.

### Admin Features
- Admin dashboard.
- Manage buyers and sellers.
- Block and unblock users.
- Suspend and reactivate sellers.
- Verify user accounts.
- Review and manage product listings.
- Approve or reject seller applications.
- Approve or reject product listings.
- View platform analytics.
- Monitor payment transactions.

## Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- JavaScript
- Fetch API

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT Authentication
- Google Gemini AI

## Project Structure

```text
bechedaw-client/
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   ├── analytics/
│   │   │   ├── listings/
│   │   │   ├── transactions/
│   │   │   └── users/
│   │   │
│   │   ├── dashboard/
│   │   │   ├── orders/
│   │   │   ├── reviews/
│   │   │   └── saved/
│   │   │
│   │   ├── login/
│   │   ├── register/
│   │   ├── products/
│   │   └── seller/
│   │
│   └── components/
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── Categories.tsx
│       ├── FeaturedProducts.tsx
│       ├── SellerSection.tsx
│       └── Footer.tsx
│
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### Installation

Clone the frontend repository:

```bash
git clone YOUR_FRONTEND_REPOSITORY_URL
```

Go to the project directory:

```bash
cd bechedaw-client
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open your browser:

```text
http://localhost:3000
```

## Backend Connection

The frontend communicates with the Bechedaw backend API.

Default backend URL:

```text
http://localhost:5000
```

Make sure the backend server and MongoDB connection are running before testing the application.

## Authentication and Authorization

Bechedaw uses JWT-based authentication.

The platform supports three roles:

- USER – Buyer
- SELLER – Approved seller
- ADMIN – Platform administrator

Role-based access control ensures that users can access only the features permitted for their accounts.

## Main Application Routes

| Route | Description |
|---|---|
| `/` | Homepage |
| `/login` | User Login |
| `/register` | User Registration |
| `/dashboard` | Role-based Dashboard |
| `/dashboard/orders` | My Orders |
| `/dashboard/reviews` | My Reviews |
| `/dashboard/saved` | Saved Items |
| `/seller/apply` | Seller Application |
| `/seller/dashboard` | Seller Dashboard |
| `/seller/dashboard/listings` | My Listings |
| `/admin/users` | User Management |
| `/admin/listings` | Listing Management |
| `/admin/analytics` | Platform Analytics |
| `/admin/categories` | Category Management |
| `/admin/seller-applications` | Seller Application Management |
| `/admin/orders` | Order Management |
| `/admin/reviews` | Review Management |
| `/admin/transactions` | Transaction Management |

## Important Notes

- New product listings require admin approval before appearing publicly.
- Seller accounts require admin approval.
- Suspended or blocked accounts cannot access protected features.
- SSLCommerz Sandbox payment integration is available and has been tested. Live payment processing has not yet been verified.

## Future Improvements

- Configure live SSLCommerz payment processing.
- Improve advanced search and filtering.
- Add more marketplace analytics.
- Deploy the complete application.

## License

This project was developed as a marketplace application assignment.

### Additional Admin Features
- Manage product categories.
- Manage buyer and seller orders.
- Manage product reviews.
- Manage seller applications.


