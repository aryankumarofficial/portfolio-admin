# Portfolio Admin

A modern admin dashboard for reading portfolio enquiries, built with Next.js, TypeScript, and shadcn/ui.

## Features

- **Authentication** - Secure login with JWT cookies
- **Messages Management** - View and manage contact form submissions
- **Inbox** - Load enquiries 25 at a time, review moderation labels, retry failed requests and mark individual messages as read
- **Dark Mode** - Built-in theme support

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: shadcn/ui + Radix UI primitives
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form + Zod
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Type Safety**: TypeScript

## Getting Started

### Prerequisites

- Node.js 20.9+ and Bun
- A running portfolio API and an admin account

### Installation

```bash
# Clone the repository
git clone https://github.com/aryankumarofficial/portfolio-admin

cd portfolio-admin

# Install dependencies
bun install

# Set the API URL in .env.local as shown below, then start the server
bun run dev -p 3001
```

The application will be available at `http://localhost:3001`.

### Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_BACKEND_API_URL=http://localhost:5000
```

## How the apps fit together

The [public portfolio](https://github.com/aryankumarofficial/personal-portfolio) owns projects in `src/lib/data/profile/projects.ts` and package prices in `src/lib/data/plans.ts`. Its contact form posts to the [Fastify API](https://github.com/aryankumarofficial/portfolio-backend), which saves the enquiry in PostgreSQL. Follow the API README to migrate that database and seed a local admin account before signing in.

The inbox lives in [MessagesList.tsx](components/dashboard/MessagesList.tsx). Its [API client](lib/api.ts) reads authenticated message pages and sends the mark-as-read update. The dashboard supports enquiries and moderation labels. Edit portfolio content in the public repository.

## Available Scripts

| Command             | Description               |
| ------------------- | ------------------------- |
| `npm run dev`       | Start development server  |
| `npm run build`     | Build for production      |
| `npm run start`     | Start production server   |
| `npm run lint`      | Run ESLint                |
| `npm run format`    | Format code with Prettier |
| `npm run typecheck` | Run TypeScript type check |

## Adding Components

To add new shadcn/ui components:

```bash
npx shadcn@latest add button
```

Components are placed in `components/ui/`.

## Project Structure

```
├── app/                    # Next.js App Router pages
├── components/           # React components
│   ├── ui/               # shadcn/ui components
│   └── ...              # Custom components
├── lib/                  # Utilities
├── stores/               # Zustand stores
├── public/               # Static assets
└── types/               # TypeScript types
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

[MIT](LICENSE)
