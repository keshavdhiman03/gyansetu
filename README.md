# GyanSetu - Bridging Minds, Building Futures

An ed-tech platform connecting students (Classes 1–12) with verified teachers for live classes, recorded lessons, home tuition, and instant doubt help.

## Features

### Pages
- **Home** — Hero slider, services showcase, stats counters, signup modal
- **About** — Company info, vision/mission, team preview, stats
- **Team** — Complete team members listing
- **Contact** — Contact form with info cards
- **Services** — 4 detailed service pages (Live Classes, Recorded Library, Home Tuition, Doubt Help)

### Key Components
- Auto-rotating hero slider with 4 slides
- Animated stat counters (triggered on scroll)
- Sticky navbar with dropdown menu
- Breadcrumb navigation on inner pages
- Responsive design with mobile hamburger menu
- Student/Teacher signup modal with tab switching
- Footer with social links and multi-column layout

### Tech Stack
- **Angular 21** (standalone components)
- **Angular Material** for forms
- **Firebase** for authentication
- **Firestore** for database
- **TypeScript 5.9**
- **Vite** for builds

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Firebase account (see FIREBASE_SETUP.md)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start
# App runs at http://localhost:4200
```

### Firebase Setup

1. Follow instructions in `FIREBASE_SETUP.md`
2. Update `src/environments/environment.ts` with your Firebase config
3. Enable Authentication and Firestore in Firebase Console

## Project Structure

```
src/
├── app/
│   ├── about/              # About page
│   ├── contact/            # Contact page
│   ├── home/               # Home page (hero, services, stats)
│   ├── login/              # Login page
│   ├── team/               # Team members page
│   ├── services/           # Service detail pages
│   │   ├── service-live/
│   │   ├── service-recorded/
│   │   ├── service-home-tuition/
│   │   └── service-doubt-help/
│   ├── shared/             # Shared components
│   │   ├── navbar/         # Sticky navbar
│   │   ├── footer/         # Footer
│   │   └── breadcrumb/     # Breadcrumb navigation
│   ├── services/           # Firebase services
│   │   ├── auth.ts         # Authentication service
│   │   └── firestore.ts    # Firestore database service
│   ├── app.config.ts       # App configuration + Firebase providers
│   └── app.routes.ts       # Routing configuration
├── environments/           # Environment configs
│   ├── environment.ts      # Development config
│   └── environment.prod.ts # Production config
└── styles.css              # Global styles (CSS variables)
```

## Available Scripts

```bash
npm start          # Start dev server
npm run build      # Build for production
npm run watch      # Build with watch mode
npm test           # Run tests
```

## Key Services

### AuthService (`src/app/services/auth.ts`)
- `signUp(email, password)` — Create new user account
- `signIn(email, password)` — Sign in existing user
- `logout()` — Sign out current user
- `isLoggedIn()` — Check auth status
- `getCurrentUser()` — Get current user object

### FirestoreService (`src/app/services/firestore.ts`)
- `createUserProfile(uid, data)` — Create user profile in Firestore
- `getUserProfile(uid)` — Get user profile by ID
- `updateUserProfile(uid, data)` — Update user profile
- `getUsersByRole(role)` — Query users by role (student/teacher)
- `createSession(data)` — Create a session booking
- `getUserSessions(userId, role)` — Get user's booked sessions

## Routing

| Path | Component |
|------|-----------|
| `/` | Home |
| `/about` | About |
| `/team` | Team |
| `/contact` | Contact |
| `/services/live-classes` | Live Classes Service |
| `/services/recorded-library` | Recorded Library Service |
| `/services/home-tuition` | Home Tuition Service |
| `/services/doubt-help` | Doubt Help Service |
| `/login` | Login |
| `/dashboard` | Dashboard (placeholder) |

## Styling

Global CSS variables in `src/styles.css`:

```css
--brand: #165DFF;       /* Primary blue */
--brand-ink: #0f3fb0;   /* Darker blue for hover */
--bg: #0b1020;          /* Dark background */
--text: #e6eefc;        /* Light text */
--muted: #b7c4e0;       /* Muted text */
--stroke: #23304d;      /* Border color */
```

## Firebase Collections

Recommended Firestore structure:

```
users/{userId}
  - email: string
  - name: string
  - role: "student" | "teacher"
  - createdAt: timestamp

sessions/{sessionId}
  - studentId: string
  - teacherId: string
  - subject: string
  - mode: string
  - status: string
  - scheduledAt: timestamp

teachers/{teacherId}
  - subjects: array
  - experience: number
  - qualification: string
  - rating: number
  - verified: boolean
```

## Development Notes

- All new components use **standalone: true** (Angular 21+ pattern)
- Services use `providedIn: 'root'` for automatic singleton injection
- Firebase providers are configured in `app.config.ts`
- CSS component styles are scoped and component-specific
- Responsive breakpoints: 960px, 700px, 600px, 450px

## Deployment

### Build for Production

```bash
npm run build
# Output: dist/gyaansetu/browser/
```

### Deploy to Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting

# Deploy
firebase deploy
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

Private project - All rights reserved

## Support

For issues or questions, contact: gyaansetu@gmail.com

---

Built with ❤️ for education in India
