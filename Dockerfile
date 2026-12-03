# myserver-hello - small, non-root, with a built-in health check
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=3000
COPY package.json server.js ./
ARG GIT_COMMIT=local
ARG APP_VERSION=dev
ENV GIT_COMMIT=$GIT_COMMIT APP_VERSION=$APP_VERSION
USER node
EXPOSE 3000
HEALTHCHECK --interval=10s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/health >/dev/null || exit 1
CMD ["node", "server.js"]
