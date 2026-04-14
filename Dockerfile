FROM node:20-alpine AS builder

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy dependency files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source
COPY . .

# Build args for env vars
ARG GOOGLE_MAPS_API_KEY
ARG GOOGLE_SHEETS_CSV_URL
ARG NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
ARG NEXT_PUBLIC_WEBHOOK_URL
ARG NEXT_PUBLIC_WEBHOOK_URL_FALLBACK

ENV GOOGLE_MAPS_API_KEY=$GOOGLE_MAPS_API_KEY
ENV GOOGLE_SHEETS_CSV_URL=$GOOGLE_SHEETS_CSV_URL
ENV NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=$NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
ENV NEXT_PUBLIC_WEBHOOK_URL=$NEXT_PUBLIC_WEBHOOK_URL
ENV NEXT_PUBLIC_WEBHOOK_URL_FALLBACK=$NEXT_PUBLIC_WEBHOOK_URL_FALLBACK

# Build static export
RUN pnpm build

# Output stage - just serve the static files
FROM nginx:alpine

COPY --from=builder /app/out /usr/share/nginx/html

# Nginx config for Next.js static export (handle trailing slashes and 404s)
RUN echo 'server { \
    listen 80; \
    root /usr/share/nginx/html; \
    index index.html; \
    location / { \
        try_files $uri $uri.html $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80
