# Cantilever

This repository contains two separate projects as folders:

- `News Platform/`
- `TravelBuddy/`

Each project has its own `client/` and `server/` subfolders. A root `.gitignore` is configured to ignore all `node_modules/` and `.env` files throughout the repository, while preserving any `.env.example` files.

## Developing

Work inside each project folder as usual. The root repo just groups them together.

## Git ignore behavior

- Ignores: any `node_modules/`, `.env`, `.env.*`, build outputs, and logs.
- Keeps: `.env.example` files for documentation.