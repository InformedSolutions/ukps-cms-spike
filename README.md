# nice-prototype

This project is a Next.js App Router site with Payload CMS integrated for content management.

## Requirements

- Node.js `20.19.0` or newer
- npm `10` or newer

The repo includes an [`.nvmrc`](/home/burtj/Repositories/nice-prototype/.nvmrc) pinned to `20.19.0`.

## Getting Started

```bash
nvm use
npm install
npm run dev
```

Open `http://localhost:3000` for the site and `http://localhost:3000/admin` for Payload admin.

## Payload Commands

```bash
npm run payload:generate:importmap
npm run payload:generate:types
```

## Supported Stack

- `payload@3.78.0`
- `@payloadcms/next@3.78.0`
- `next@15.4.11`
- `react@19.1.1`

## Notes

- Payload uses a local SQLite database at `payload.db` by default.
- After switching Node versions, rerun `npm install` so native modules and the lockfile state match the supported runtime.
