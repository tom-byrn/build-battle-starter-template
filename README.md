# Build Battle Starter Template

A small Next.js starter for Build Battle participants. It has no Convex dependency and no required secrets, so it can be copied, edited, and deployed quickly.

## Use this template

Create a new repo from this template, then clone your new repo locally.

```bash
git clone <your-repo-url>
cd <your-repo-name>
```

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`, replace the starter screen with the battle prompt, and keep the result playable in the browser.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Deploy

Deploy the finished build to a public HTTPS URL. Vercel is the fastest path for this template:

```bash
npx vercel
```

Submit the final public URL back to the Build Battle room before the timer ends.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui source components
