# Spice Garden

## Project Title
Spice Garden

## Description / Overview
Spice Garden is a restaurant web application built with React, TypeScript, Vite, Tailwind CSS, and Supabase. It combines a customer-facing dining experience with menu browsing, guided ordering, reservations, live order tracking, and an admin dashboard for restaurant operations.

The project includes:
- A polished public website for customers
- A dynamic menu experience with browse and guided ordering modes
- Cart and checkout flows for dine-in and parcel orders
- Real-time order tracking and kitchen display screens
- An admin interface for orders, menu items, chefs, and analytics

## Screenshots
### Hero / Front Page
![Hero / Front Page](public/screenshots/hero-frontpage.png)

### The Menu
![The Menu](public/screenshots/the-menu.png)

### Guided Ordering
![Guided Ordering](public/screenshots/food-order.png)

### Food Order Card
![Food Order Card](public/screenshots/food-order-card.png)

### Reservation
![Reservation](public/screenshots/reservation.png)

### Today's Special
![Today's Special](public/screenshots/todays-special.png)

### Guest Reviews
![Guest Reviews](public/screenshots/guest-reviews.png)

### Our Chefs
![Our Chefs](public/screenshots/our-chefs.png)

### Admin Order
![Admin Order](public/screenshots/admin-order.png)

### Admin Menu
![Admin Menu](public/screenshots/admin-menu.png)

### Admin Chefs Profile
![Admin Chefs Profile](public/screenshots/admin-chefs-profile.png)

## Features
- Home page with brand storytelling, chef section, specials, and testimonials
- Interactive menu with filters, search, category navigation, and item details
- Guided ordering mode for course-by-course selection
- Cart drawer with floating cart access
- Checkout flow with email OTP verification
- Dine-in and parcel ordering support
- Real-time order tracking page
- Kitchen display screen for operational staff
- Admin dashboard for managing:
  - Orders
  - Menu categories and dishes
  - Chef profiles
  - Business analytics
- Reservation form with date, time, guests, and occasion inputs
- Supabase-powered backend and real-time subscriptions
- Localhost-only admin fallback when Supabase is unavailable

## Tech Stack
### Frontend
- React 18
- TypeScript
- Vite
- React Router
- Tailwind CSS
- shadcn/ui
- Framer Motion
- Recharts
- React Hook Form
- Zod

### Backend / Platform
- Supabase
- Supabase Auth
- Supabase Database
- Supabase Realtime
- Supabase Edge Functions

### Testing / Tooling
- Vitest
- Testing Library
- ESLint
- PostCSS

## Architecture / System Design
The application follows a client-first architecture with Supabase as the backend platform.

### Main layers
- Presentation layer: React pages and reusable UI components
- State layer: React context for cart and auth, plus React Query provider
- Backend integration layer: Supabase client for auth, database, realtime, and edge functions
- Operational layer: Admin dashboard, kitchen display, and order tracking

### Key modules
- `src/pages`: Route-level pages
- `src/components`: Shared and feature-specific UI components
- `src/contexts`: Cart and auth state
- `src/integrations/supabase`: Supabase client and generated types
- `supabase/functions`: Edge functions such as order placement
- `supabase/migrations`: Database schema and policy history

## How It Works (Workflow)
The workflow below is written in Mermaid, which renders like a diagram on GitHub-compatible viewers.

```mermaid
flowchart TD
    A[Customer opens website] --> B[Browse menu or guided ordering]
    B --> C[Add dishes to cart]
    C --> D[Choose dine-in or parcel]
    D --> E[Checkout form]
    E --> F[Email OTP verification]
    F --> G[Customer details and special requests]
    G --> H[Invoke Supabase Edge Function: place-order]
    H --> I[Order saved in Supabase]
    I --> J[Admin dashboard receives live data]
    I --> K[Kitchen display receives live updates]
    I --> L[Customer opens tracking page]
    J --> M[Admin updates order status]
    K --> M
    M --> N[Realtime update sent to customer tracking page]
```

## Installation
### Prerequisites
- Node.js 18+ recommended
- npm
- Supabase project for full backend functionality

### Clone and install
```bash
git clone <your-repository-url>
cd spice-garden
npm install
```

## Setup Instructions
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create or update the `.env` file with valid Supabase credentials.
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open:
   ```text
   http://localhost:8080
   ```

### Important current setup note
The Supabase URL currently checked into this repository does not resolve publicly. Because of that:
- Menu fallback data is used when live menu data is unavailable
- A localhost-only admin fallback is enabled for development login

To restore full hosted functionality, replace the `.env` values with a valid Supabase project URL and anon key.

## Usage
### Customer flow
- Visit `/` for the public homepage
- Visit `/menu` to explore dishes
- Add items to cart and place a dine-in or parcel order
- Track an order on `/track?id=<order_id>`
- Submit reservation requests on `/reservations`

### Admin flow
- Visit `/login`
- If Supabase is configured correctly, sign in through Supabase Auth
- If Supabase is unavailable on localhost, use the local fallback credentials:
  - Email: `your_email@example.com`
  - Password: `Admin@123`
- Access the dashboard at `/admin`
- Open the kitchen screen at `/kitchen`

## Environment Variables
Create a `.env` file in the project root.

### Frontend variables
```env
VITE_SUPABASE_PROJECT_ID="your_project_id"
VITE_SUPABASE_PUBLISHABLE_KEY="your_supabase_anon_key"
VITE_SUPABASE_URL="https://your-project-id.supabase.co"
```

### Supabase Edge Function variables
These are configured in the Supabase project, not in Vite:
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

## API Endpoints
This project uses Supabase services rather than a custom Express or Next.js API.

### Supabase Auth
- `signInWithPassword`
- `signUp`
- `signInWithOtp`
- `verifyOtp`
- `signOut`

### Supabase Database Tables
- `menu_categories`
- `menu_items`
- `orders`
- `chefs`
- `profiles`
- `reviews`
- `user_roles`

### Supabase Edge Function
- `place-order`

#### Purpose
Creates a new order in the `orders` table.

#### Expected request body
```json
{
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "customerPhone": "+91 9876543210",
  "items": [
    {
      "name": "Butter Chicken",
      "price": 420,
      "quantity": 1,
      "isVeg": false
    }
  ],
  "totalAmount": 420,
  "specialInstructions": "Less spicy",
  "orderType": "dine-in"
}
```

#### Response
```json
{
  "success": true,
  "orderId": "uuid",
  "message": "Order confirmed! Your order #ABC12345 has been placed."
}
```

## Folder Structure
```text
spice-garden/
|-- public/
|-- src/
|   |-- assets/
|   |-- components/
|   |   |-- admin/
|   |   `-- ui/
|   |-- contexts/
|   |-- data/
|   |-- hooks/
|   |-- integrations/
|   |   `-- supabase/
|   |-- lib/
|   |-- pages/
|   `-- test/
|-- supabase/
|   |-- functions/
|   |   `-- place-order/
|   `-- migrations/
|-- index.html
|-- package.json
|-- tailwind.config.ts
|-- vite.config.ts
`-- README.md
```

## Configuration
### Frontend
- `vite.config.ts`: Vite dev/build configuration
- `tailwind.config.ts`: Tailwind theme and content scanning
- `postcss.config.js`: PostCSS processing
- `eslint.config.js`: Lint rules

### Authentication
- Supabase Auth is used when a valid project is configured
- Localhost-only fallback admin auth is available for development if Supabase is unreachable

### Data
- Live menu data is fetched from Supabase tables
- Local fallback menu data is used when remote menu data is empty or unavailable

## Deployment
### Recommended deployment stack
- Frontend: Vercel, Netlify, or any static hosting provider
- Backend: Supabase project with database, auth, realtime, and edge functions

### Typical deployment steps
1. Add correct environment variables in your hosting provider
2. Build the app:
   ```bash
   npm run build
   ```
3. Deploy the `dist` output
4. Deploy Supabase migrations and edge functions
5. Verify auth, ordering, and realtime subscriptions in production

### Performance considerations
- Vite provides fast local development and optimized production builds
- Realtime updates improve operational responsiveness for admins and kitchen staff
- Animated UI improves UX but can increase bundle size
- The current build emits a large JavaScript bundle warning, so code-splitting is a likely next optimization

## Security Features
- Role-based access model using `user_roles`
- Admin-only database operations enforced through Supabase RLS policies
- Supabase Auth for user identity
- OTP-based verification during customer checkout
- Edge function uses service role key server-side for order writes
- Local admin fallback is restricted to localhost development usage

## Use Cases
- Restaurant digital menu experience
- Dine-in and parcel ordering
- Internal kitchen display operations
- Live customer order tracking
- Admin-led menu management
- Chef/team profile management
- Restaurant reservations and guest intake

## Limitations
- The currently committed Supabase project reference is invalid and must be replaced for full backend functionality
- Reservation submissions are currently client-side only and do not persist to Supabase
- Local admin fallback is intended only for localhost development
- Some admin modules depend on live Supabase connectivity
- The project currently has minimal automated test coverage

## Future Improvements / Roadmap
- Replace placeholder Supabase credentials with a working project
- Persist reservation form data to the backend
- Add payment gateway integration
- Add order history for authenticated customers
- Improve build size with route-based code splitting
- Add stronger automated test coverage
- Add image optimization pipeline
- Add audit logging for admin actions
- Add offline-friendly fallback behavior for more customer flows

## Contributing Guidelines
1. Fork the repository
2. Create a feature branch
3. Make focused changes
4. Run linting and tests
5. Submit a pull request with a clear description

### Suggested checks before opening a PR
```bash
npm run lint
npm run test
npm run build
```

## Testing
### Available commands
```bash
npm run test
npm run test:watch
npm run lint
npm run build
```

### Current testing setup
- Vitest for unit testing
- Testing Library for React components
- Example test files inside `src/test`

## License
No license has been specified in this repository yet.

If this project will be shared publicly, add a license such as MIT, Apache-2.0, or a proprietary internal-use license depending on your goals.

## Author / Team
Spice Garden project team

If you want, replace this section with:
- Your name
- Organization name
- Contact email
- Portfolio or GitHub link

## Acknowledgements
- Vite
- React
- Tailwind CSS
- shadcn/ui
- Supabase
- Framer Motion
- Recharts
- Lucide Icons

## FAQ
### Why does login say "Failed to fetch" or use local admin mode?
Because the Supabase project URL currently stored in the repository does not resolve. Update the `.env` file with a valid Supabase URL and anon key.

### Why does the menu still load even when Supabase is unavailable?
The menu page includes a local fallback dataset so the site remains usable during development or backend outages.

### Why can I log in locally with `your_email@example.com / Admin@123`?
That is a localhost-only fallback added for development while Supabase is unreachable. It is not a replacement for proper production authentication.

### How do I enable real admin access in production?
Create a valid Supabase user, assign the `admin` role in `public.user_roles`, and use a working Supabase project configuration.
