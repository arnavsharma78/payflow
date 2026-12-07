# Paytm Monorepo

A digital wallet application built using Next.js, TypeScript, PostgreSQL, Prisma, and Turborepo. It supports user authentication, wallet management, adding money, and peer-to-peer (P2P) transactions.

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/arnavsharma78/payflow
```

Navigate into the cloned project:

```bash
cd week17_paytm_monorepo
```

### 2. Install Dependencies

From the root directory of the project, run:

```bash
npm install
```

### 3. Configure Environment Variables

**A. User App Environment**

Navigate to:

`apps/user-app/`

Create a `.env` file and add the following:

```env
JWT_SECRET=your_secret
NEXTAUTH_URL=http://localhost:3001
```

**B. Database Environment**

Navigate to:

`packages/db/`

Create a `.env` file and add your PostgreSQL connection URL:

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/DATABASE_NAME"
```

Replace `USER`, `PASSWORD`, and `DATABASE_NAME` with your PostgreSQL credentials.

### 4. Set Up the Database

Open the terminal inside `packages/db/` and run the following commands:

**Run Prisma migrations:**

```bash
npx prisma migrate dev
```

**Generate Prisma Client:**

```bash
npx prisma generate
```

**Seed the database:**

```bash
npx prisma db seed
```

This will apply the database schema, generate the Prisma Client, and populate the database with initial seed data.

### 5. Start the Development Server

Navigate to the user application:

```bash
cd apps/user-app
```

Start the development server:

```bash
npm run dev
```

Open your browser and visit:

http://localhost:3001

## Demo Login Credentials

You can use the following credentials to log in:

| Field        | Value        |
| ------------ | ------------ |
| Phone Number | `1111111111` |
| Password     | `alice`      |

These are demo credentials configured in the database seed file (`seed.ts`).

## Tech Stack

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **Backend:** Node.js, Next.js API Routes
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Monorepo:** Turborepo
- **Authentication:** NextAuth.js, JWT
