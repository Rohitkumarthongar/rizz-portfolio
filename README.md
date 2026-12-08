# Dynamic Portfolio - Full-Stack Developer & Freelancer

A fully dynamic, database-driven portfolio with system theme detection and freelancing features.

## Features

- **Dynamic Content**: All data (profile, skills, projects, blogs, services) stored in database
- **System Theme Detection**: Automatically adapts to system dark/light mode
- **Freelancing Features**: 
  - Availability status
  - Hourly rates display
  - Service offerings
  - Client type badges (freelance, agency, personal)
- **Database-Driven**: PostgreSQL/SQLite with Prisma ORM
- **Modern Stack**: Next.js 15, React 18, TypeScript, Tailwind CSS
- **Animations**: Framer Motion for smooth interactions
- **Responsive**: Mobile-first design

## Setup

1. **Install dependencies**:
```bash
npm install
```

2. **Setup database**:
```bash
# Copy environment file
cp .env.example .env

# Edit .env and add your DATABASE_URL
# For development, you can use SQLite:
# DATABASE_URL="file:./dev.db"

# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed with sample data
npm run db:seed
```

3. **Run development server**:
```bash
npm run dev
```

4. **Open browser**: http://localhost:3000

## Database Management

- **Prisma Studio** (GUI): `npm run db:studio`
- **Generate client**: `npm run db:generate`
- **Push schema**: `npm run db:push`
- **Seed data**: `npm run db:seed`

## API Routes

All data is accessible via REST APIs:

- `GET /api/profile` - Get profile data
- `GET /api/skills` - Get all skill categories
- `GET /api/projects` - Get all projects
- `GET /api/services` - Get freelance services
- `GET /api/blogs` - Get blog posts

## Customization

### Update Profile
Edit data via Prisma Studio or directly in the database:
```bash
npm run db:studio
```

### Add Skills
Use the API or Prisma Studio to add new skill categories and skills.

### Add Projects
Projects support:
- Technologies array
- Highlights array
- Metrics (JSON)
- Client type (freelance, agency, personal)
- Featured flag

### Theme Customization
The theme automatically detects system preferences (light/dark/system).
Users can manually override via the theme toggle in navigation.

## Deployment

1. **Setup production database** (PostgreSQL recommended)
2. **Set environment variables**:
   - `DATABASE_URL`
3. **Build and deploy**:
```bash
npm run build
npm start
```

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL/SQLite
- **ORM**: Prisma
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Theme**: next-themes

## License

MIT
# rizz-portfolio
# rizz-portfolio
# rizz-portfolio
# rizz-portfolio
