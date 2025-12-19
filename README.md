# giftlist-mvp

A guest-friendly gift claiming system for weddings, birthdays, and events. No required account creation for gift claimers.

## Features

- **Semi-Anonymous Gift Claiming**: Gifters can claim gifts with or without providing their name
- **No Account Required**: Simple, friction-free experience for guests
- **Real-time Updates**: See which gifts are available and claimed in real-time
- **Responsive Design**: Works beautifully on mobile and desktop devices

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Install dependencies
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Testing the Semi-Anonymous Gifter Experience

Visit the test giftlist at:
- **Static URL**: [http://localhost:3000/giftlist/test-wedding](http://localhost:3000/giftlist/test-wedding)

This test page includes:
- 8 sample gift items with images and prices
- Gift claiming interface with optional name input
- Visual distinction between available and claimed gifts
- Stats showing available vs claimed gifts

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
giftlist-mvp/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page
│   ├── globals.css             # Global styles
│   └── giftlist/
│       └── test-wedding/       # Test giftlist
│           ├── data.ts         # Sample gift data
│           └── page.tsx        # Giftlist page component
├── package.json
└── README.md
```

## Technology Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **React 19** - UI components

## License

ISC
