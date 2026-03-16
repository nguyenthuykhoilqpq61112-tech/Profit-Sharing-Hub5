# Workspace

## Overview

pnpm workspace monorepo using TypeScript. A 网赚项目分享平台 (Make Money Online project sharing platform) with a full-stack React + Express backend.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React 19 + Vite + TailwindCSS + shadcn/ui + framer-motion
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Auth**: Cookie-based session auth (custom, SHA256 hashed passwords)

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server (backend)
│   └── wangzhuan/          # React + Vite frontend (served at /)
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── tsconfig.json
└── package.json
```

## Features

- **注册/登录** - Cookie-based auth, SHA256 password hashing
- **免费项目** - Free make-money project listings (12 sample projects)
- **付费项目** - Premium locked content requiring VIP membership
- **购买会员** - VIP monthly (¥29.9), VIP quarterly (¥79.9), SVIP yearly (¥199.9)
- **个人中心** - User profile with invite code, membership status
- **获取分享链接** - Generate referral links with user ID tracking
- **网赚文章** - Make money online articles (5 sample articles)
- **网赚教程** - Tutorials (mix of free and paid, 6 samples)
- **联系方式** - Contact page with QQ/WeChat/email info
- **友情链接** - Friend links page (6 sample links)

## Database Tables

- `users` - User accounts with membership status and invite codes
- `projects` - Free and paid projects
- `articles` - Network money articles
- `tutorials` - Free and paid tutorials
- `friend_links` - Partner website links

## API Endpoints

All under `/api`:
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Current user info
- `GET /api/projects` - List projects (type=free|paid|all)
- `GET /api/projects/:id` - Project detail
- `GET /api/projects/:id/share-link` - Get share link
- `GET /api/articles` - List articles
- `GET /api/articles/:id` - Article detail
- `GET /api/tutorials` - List tutorials
- `GET /api/tutorials/:id` - Tutorial detail
- `GET /api/membership/plans` - Membership plans
- `POST /api/membership/purchase` - Purchase membership (simulated)
- `GET /api/user/profile` - User profile
- `PUT /api/user/profile` - Update profile
- `GET /api/friend-links` - Friend links

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes in `src/routes/`. Uses cookie-based auth.

### `artifacts/wangzhuan` (`@workspace/wangzhuan`)

React + Vite frontend. Dark professional theme with gradient accents. Chinese language UI.

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL.

Run codegen: `pnpm --filter @workspace/api-spec run codegen`
Push schema: `pnpm --filter @workspace/db run push`
