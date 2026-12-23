# Bechedaw – Community Buy & Sell Marketplace

Bechedaw is a community-based online marketplace where users can buy and sell pre-owned products. The platform provides a secure and user-friendly environment for buyers, sellers, and administrators.

## Live Demo

- **Live Website:** https://bechedaw-client-orcin.vercel.app
- **Backend API:** https://bechedaw-server-zszm.onrender.com
- **Frontend GitHub:** https://github.com/nazmincodes/Bechedaw-client
- **Backend GitHub:** https://github.com/nazmincodes/Bechedaw-server

## Features

### Buyer Features
- User registration and login.
- BetterAuth email and password authentication.
- Google login.
- Browse approved product listings.
- Search by title and description.
- Filter by category, condition, price, and location.
- Sort by newest, price, and popularity.
- Paginated product listings.
- View detailed product information.
- Place product orders.
- Track order history and status.
- Save and remove favorite products.
- Submit product reviews after successful delivery.
- AI-powered shopping assistant.

### Seller Features
- Apply for a seller account.
- Access the seller dashboard after admin approval.
- Create product listings.
- View and manage personal listings.
- Edit and delete listings.
- View customer orders.
- Update order statuses.

### Admin Features
- Admin dashboard.
- Manage buyers and sellers.
- Block and unblock users.
- Suspend and reactivate sellers.
- Verify user accounts.
- Manage product listings.
- Approve or reject listings.
- Approve or reject seller applications.
- Manage product categories.
- Manage buyer and seller orders.
- Manage product reviews.
- View platform analytics.
- Monitor payment transactions.

## Technology Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS
- BetterAuth Client
- Google OAuth
- Fetch API

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- BetterAuth
- JWT Authentication
- Google Gemini AI
- SSLCommerz Sandbox

## Project Structure

```text
bechedaw-client/
├── public/
├── src/
│   ├── app/
│   │   ├── admin/
│   │   ├── dashboard/
│   │   ├── login/
│   │   ├── register/
│   │   ├── products/
│   │   └── seller/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Categories.tsx
│   │   ├── FeaturedProducts.tsx
│   │   ├── SellerSection.tsx
│   │   ├── Footer.tsx
│   │   └── AIChatbot.tsx
│   └── lib/
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the frontend repository:

```bash
git clone https://github.com/nazmincodes/Bechedaw-client.git
```

Navigate to the project directory:

```bash
cd Bechedaw-client
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the frontend root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id
```

Use your configured backend URL and Google OAuth Client ID.

Never expose private credentials or Google Client Secrets in frontend environment variables.

### Run Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Production Build

```bash
npm run build
```

## Backend Connection

The frontend communicates with the Bechedaw backend REST API.

Local backend:

```text
http://localhost:5000
```

Production backend:

```text
https://bechedaw-server-zszm.onrender.com
```

The frontend API URL is configured using `NEXT_PUBLIC_API_URL`.

## Authentication and Authorization

The application supports three roles:

- **USER:** Buyer
- **SELLER:** Approved seller
- **ADMIN:** Platform administrator

Authentication uses BetterAuth and JWT-based verification. Google login is also supported.

Role-based access control restricts protected features and operations according to the user's role.

## Main Application Routes

| Route | Description |
|---|---|
| `/` | Homepage |
| `/login` | User Login |
| `/register` | User Registration |
| `/dashboard` | User Dashboard |
| `/dashboard/orders` | My Orders |
| `/dashboard/reviews` | My Reviews |
| `/dashboard/saved` | Saved Items |
| `/products/[id]` | Product Details |
| `/seller/apply` | Seller Application |
| `/seller/dashboard` | Seller Dashboard |
| `/seller/dashboard/listings` | My Listings |
| `/seller/dashboard/listings/create` | Create Listing |
| `/admin/users` | User Management |
| `/admin/listings` | Listing Management |
| `/admin/analytics` | Platform Analytics |
| `/admin/categories` | Category Management |
| `/admin/seller-applications` | Seller Application Management |
| `/admin/orders` | Order Management |
| `/admin/reviews` | Review Management |
| `/admin/transactions` | Transaction Management |

## Payment Integration

SSLCommerz Sandbox payment integration is available and has been tested.

Live payment processing has not yet been verified.

## Deployment

- Frontend deployed using Vercel.
- Backend deployed using Render.
- MongoDB database hosted on MongoDB Atlas.

## Important Notes

- New listings require admin approval before appearing publicly.
- Seller accounts require admin approval.
- Blocked users and suspended sellers cannot access restricted features.
- Only approved listings are available for public browsing.
- Product reviews require successful order delivery.

## License

This project was developed as a marketplace application assignment.