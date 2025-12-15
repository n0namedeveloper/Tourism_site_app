# Jaskyňa Zlá diera - Cave Tourism Website

A Tourism website for the Jaskyňa Zlá diera cave in Slovakia.

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Lightning fast build tool
- **Tailwind CSS 4** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Beautiful icons
- **React Day Picker** - Date selection for bookings

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd jaskyna-zla-diera
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This will create an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
jaskyna-zla-diera/
├── src/
│   ├── components/
│   │   ├── tabs/          # Tab content components
│   │   ├── ui/            # Reusable UI components
│   │   ├── figma/         # Figma-related components
│   │   ├── Header.tsx     # Main header with navigation
│   │   ├── Hero.tsx       # Hero section
│   │   ├── TabsContent.tsx
│   │   └── ScrollToTop.tsx
│   ├── lib/
│   │   └── translations.ts # Bilingual translations
│   ├── styles/
│   │   └── globals.css    # Global styles and Tailwind
│   ├── App.tsx            # Main app component
│   └── main.tsx           # Entry point
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Private project - All rights reserved

## Contact

sasmannew@gmail.com - Design and coding.
