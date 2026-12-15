# Landing Red Futura

*Automatically synced with your [v0.dev](https://v0.dev) deployments*

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com/simons-projects-2daabdac/v0-landing-red-futura)
[![Built with v0](https://img.shields.io/badge/Built%20with-v0.dev-black?style=for-the-badge)](https://v0.dev/chat/projects/x35nEZ8Vxkj)

## Overview

This repository will stay in sync with your deployed chats on [v0.dev](https://v0.dev).
Any changes you make to your deployed app will be automatically pushed to this repository from [v0.dev](https://v0.dev).

## Deployment

The site runs as a Docker container on the CRM server, behind the host nginx that serves `red-futura.com`.
The container listens on `127.0.0.1:3001` only; nginx is the single public entry point.

On the server, from `/opt/red-futura-landing`:

```bash
cp .env.example .env   # first time only, then fill in the values
./deploy.sh            # git pull, rebuild the image, restart the container
```

The values in `.env` are build arguments: Next.js bakes them into the static export, so a change needs a rebuild.

## Build your app

Continue building your app on:

**[https://v0.dev/chat/projects/x35nEZ8Vxkj](https://v0.dev/chat/projects/x35nEZ8Vxkj)**

## How It Works

1. Create and modify your project using [v0.dev](https://v0.dev)
2. Deploy your chats from the v0 interface
3. Changes are automatically pushed to this repository
4. Vercel deploys the latest version from this repository
