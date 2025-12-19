# GiftList MVP

A guest-friendly gift claiming system for weddings, birthdays, and events. No required account creation for gift claimers.

## Features

- 🎁 **Easy Gift List Creation** - Create and manage multiple gift lists for different events
- 👥 **Guest-Friendly** - Guests can claim gifts without creating an account
- 🔗 **Simple Sharing** - Share your list with a single, unique link
- ✨ **Priority Levels** - Mark gifts as normal, high priority, or must-have
- 📋 **Claim Management** - See who claimed what and manage claims
- 💰 **Price & Links** - Add prices, product URLs, and images to gifts
- 🔒 **Secure Authentication** - Event organizers have secure accounts with NextAuth

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Database**: SQLite with Prisma ORM
- **Authentication**: NextAuth.js
- **Styling**: Tailwind CSS
- **UI Notifications**: React Hot Toast

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd giftlist-mvp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and update the following:
   ```env
   DATABASE_URL="file:./dev.db"
   NEXTAUTH_SECRET="your-secret-key-change-this-in-production"
   NEXTAUTH_URL="http://localhost:3000"
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

   To generate a secure NEXTAUTH_SECRET, run:
   ```bash
   openssl rand -base64 32
   ```

4. **Initialize the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### For Event Organizers

1. **Create an Account**
   - Visit `/register` and create your account
   - Log in with your credentials

2. **Create a Gift List**
   - Go to your dashboard
   - Click "Create New List"
   - Add event details (title, description, event date)

3. **Add Gifts**
   - Click on your gift list
   - Add gifts with names, descriptions, prices, and links
   - Set priority levels for important gifts

4. **Share Your List**
   - Copy the unique share link from your gift list
   - Share it with your guests via email, social media, or messaging

### For Guests

1. **Access the List**
   - Open the link shared by the event organizer
   - No account creation required

2. **Claim a Gift**
   - Browse available gifts
   - Click "Claim This Gift" on your chosen item
   - Enter your name and optional contact info
   - Add a message if desired

3. **That's it!**
   - The gift is now marked as claimed
   - The organizer can see who claimed it

## Project Structure

```
giftlist-mvp/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/         # Login page
│   │   │   └── register/      # Registration page
│   │   ├── api/               # API routes
│   │   │   ├── auth/          # NextAuth endpoints
│   │   │   ├── gift-lists/    # Gift list CRUD
│   │   │   ├── gifts/         # Gift CRUD
│   │   │   ├── claims/        # Claim management
│   │   │   ├── public/        # Public endpoints
│   │   │   └── register/      # User registration
│   │   ├── dashboard/         # Dashboard and management
│   │   ├── list/[slug]/       # Public gift list view
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Navbar.tsx
│   │   └── Providers.tsx
│   └── lib/
│       ├── auth.ts            # NextAuth configuration
│       ├── prisma.ts          # Prisma client
│       └── utils.ts           # Utility functions
├── .env.example               # Environment variables template
├── package.json               # Dependencies
├── tailwind.config.js         # Tailwind configuration
└── tsconfig.json              # TypeScript configuration
```

## Database Schema

### User
- Stores event organizer accounts
- Fields: id, email, password, name, timestamps

### GiftList
- Represents an event's gift list
- Fields: id, title, description, eventDate, slug, userId, timestamps
- Relations: belongs to User, has many Gifts

### Gift
- Individual gift items
- Fields: id, name, description, price, imageUrl, url, priority, giftListId, timestamps
- Relations: belongs to GiftList, has one Claim

### Claim
- Tracks gift claims by guests
- Fields: id, claimerName, claimerEmail, message, giftId, createdAt
- Relations: belongs to Gift

## API Endpoints

### Authentication
- `POST /api/register` - Create new user account
- `POST /api/auth/signin` - Sign in (NextAuth)
- `POST /api/auth/signout` - Sign out (NextAuth)

### Gift Lists (Protected)
- `GET /api/gift-lists` - Get all user's gift lists
- `POST /api/gift-lists` - Create new gift list
- `GET /api/gift-lists/[id]` - Get specific gift list
- `PATCH /api/gift-lists/[id]` - Update gift list
- `DELETE /api/gift-lists/[id]` - Delete gift list

### Gifts (Protected)
- `POST /api/gifts` - Add gift to list
- `PATCH /api/gifts/[id]` - Update gift
- `DELETE /api/gifts/[id]` - Delete gift

### Claims
- `POST /api/claims` - Claim a gift (Public)
- `DELETE /api/claims/[id]` - Remove claim (Protected)

### Public
- `GET /api/public/gift-list/[slug]` - Get public gift list view

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push Prisma schema to database
- `npm run db:studio` - Open Prisma Studio
- `npm run db:generate` - Generate Prisma Client

## Deployment

### Database Setup

For production, replace SQLite with a production database:

1. Update `prisma/schema.prisma` datasource to use PostgreSQL:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

2. Update your `.env` with production database URL

3. Run migrations:
   ```bash
   npx prisma migrate dev
   ```

### Vercel Deployment

1. Push your code to GitHub
2. Import project to Vercel
3. Set environment variables
4. Deploy

## Future Enhancements

- [ ] Email notifications for gift claims
- [ ] Image upload functionality
- [ ] Gift categories/tags
- [ ] Multiple list templates
- [ ] Export gift list to PDF
- [ ] Guest comments on claimed gifts
- [ ] Dark mode support

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.
