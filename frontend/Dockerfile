FROM node:24-bookworm-slim

ARG API_BASE_URL=http://backend:8000
ARG NEXT_PUBLIC_API_BASE_URL=/api
ARG DEMO_MODE=false
ENV API_BASE_URL=$API_BASE_URL \
    NEXT_PUBLIC_API_BASE_URL=$NEXT_PUBLIC_API_BASE_URL \
    DEMO_MODE=$DEMO_MODE \
    NEXT_TELEMETRY_DISABLED=1
WORKDIR /app
RUN chown node:node /app
COPY --chown=node:node . .
USER node
RUN npm ci --no-audit --no-fund && npm run build && npm cache clean --force
ENV NODE_ENV=production
EXPOSE 3000
CMD ["npm", "start", "--", "--hostname", "0.0.0.0"]
