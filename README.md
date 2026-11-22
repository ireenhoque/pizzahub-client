# 🍕 PizzaHub — Pizza Ordering Platform

PizzaHub is a modern, full-stack pizza ordering platform designed to provide customers with a seamless food ordering experience. Built with **Next.js 16, React 19, and TypeScript**, the application features user authentication, pizza browsing, order management, and role-based dashboards for customers, vendors, and administrators.

The frontend integrates with a dedicated Express.js backend API and uses Better Auth for authentication, MongoDB for data persistence, and Stripe for subscription payments.

## 🌐 Live Demo

- **Live Application:** [PizzaHub](https://pizzahub-client-ashen.vercel.app)
- **Backend API:** [PizzaHub Server](https://pizzahub-server-phi.vercel.app)

## ✨ Key Features

- **User Authentication:** Secure authentication and session management using Better Auth.
- **Google OAuth:** Supports Google authentication.
- **Role-Based Dashboards:** Dedicated interfaces and functionality for customers, vendors, and administrators.
- **Pizza Browsing:** Explore available pizzas and discover menu items.
- **Order Management:** Provides customer-facing ordering and order management functionality.
- **Vendor Dashboard:** Supports vendor-side operations and management.
- **Admin Dashboard:** Provides administrative functionality for managing platform operations.
- **Premium Subscriptions:** Stripe integration for vendor subscription checkout and billing.
- **Responsive Design:** User-friendly interface across desktop, tablet, and mobile devices.
- **Theme Support:** Light and dark theme management.
- **Data Fetching:** TanStack Query for managing asynchronous server-state operations.
- **Notifications:** Interactive feedback using Sonner toast notifications.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Framework | Next.js 16 |
| UI Library | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| UI Components | shadcn/ui, Base UI |
| Authentication | Better Auth |
| Database | MongoDB |
| Data Fetching | TanStack Query |
| Payment Integration | Stripe |
| Theme Management | next-themes |
| Notifications | Sonner |
| Icons | Lucide React |
| Deployment | Vercel |

## 🏗️ Architecture

PizzaHub follows a separated frontend and backend architecture.

- **Frontend:** Next.js application responsible for the user interface, navigation, authentication experience, and client-side interactions.
- **Backend:** Express.js REST API responsible for application operations, business logic, database interactions, and payment-related functionality.
- **Database:** MongoDB stores application data and supports shared authentication data.
- **Authentication:** Better Auth handles authentication, while the backend validates JWTs through the configured JWKS endpoint.
- **Payments:** Stripe handles vendor subscription billing.

### Related Repository

**Backend Repository:** [ireenhoque/pizzahub-server](https://github.com/ireenhoque/pizzahub-server)

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 20 or later
- npm
- MongoDB (local installation or MongoDB Atlas account)
- Google Cloud credentials (for Google OAuth)
- Stripe account (for subscription functionality)

### 1. Clone the Repository

```bash
git clone https://github.com/ireenhoque/pizzahub-client.git
```

### 2. Navigate to the Project Directory

```bash
cd pizzahub-client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root by copying the example configuration:

```bash
cp .env.example .env.local
```

Configure the following environment variables:

```env
# API Configuration
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Better Auth Configuration
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000

# MongoDB Configuration
MONGODB_URI=your_mongodb_connection_string
DB_NAME=pizzahub

# JWT Configuration
JWT_ISSUER=http://localhost:3000
JWT_AUDIENCE=http://localhost:3000

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

**Important:**
- Replace all placeholder values with your actual configuration.
- Never commit `.env.local` or expose secret credentials.
- Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser and must never contain secrets.
- Configure production environment variables in Vercel before building and deploying the application.

### 5. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the application for production |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format TypeScript and TSX files using Prettier |
| `npm run typecheck` | Check TypeScript types without generating output |

## 🔑 Authentication Configuration

PizzaHub uses Better Auth for user authentication and session management.

The application supports Google OAuth authentication and JWT-based communication between the frontend and backend.

For local development:

1. Configure the Better Auth secret and application URL.
2. Set up MongoDB connection details.
3. Configure Google OAuth credentials in Google Cloud Console.
4. Add the authorized redirect URI:

```text
http://localhost:3000/api/auth/callback/google
```

5. Ensure the JWT issuer and audience match the backend configuration.

## 💳 Stripe Integration

Stripe is used for vendor premium subscription functionality.

The frontend integrates with Stripe.js to support the subscription checkout experience, while the backend handles payment processing and webhook verification.

For payment configuration, refer to the [PizzaHub Server repository](https://github.com/ireenhoque/pizzahub-server).

## ☁️ Deployment

The frontend is deployed on **Vercel**.

To deploy your own instance:

1. Import the GitHub repository into Vercel.
2. Configure the required environment variables in Project Settings.
3. Set the production backend API URL.
4. Configure the production site URL.
5. Add the production Google OAuth redirect URI.
6. Ensure Better Auth and JWT configuration matches the backend.
7. Deploy the application.

**Note:** `NEXT_PUBLIC_*` variables must be configured before the production build because Next.js inlines them into the client bundle.

## 👩‍💻 Author

**Ireen Hoque**

- GitHub: [@ireenhoque](https://github.com/ireenhoque)

## 🔗 Related Project

- [PizzaHub Backend API](https://github.com/ireenhoque/pizzahub-server)

---

If you find this project interesting, consider giving the repository a ⭐ on GitHub!
