# syntax=docker/dockerfile:experimental
# Base Image
FROM node:18.14.1-alpine3.16 as base
ENV VERSION=$VERSION
WORKDIR /app
COPY package*.json .
RUN npm install
COPY prisma prisma
RUN npx prisma generate

# Test Image
FROM base as test
ENTRYPOINT node --test tests/index.js

# Production Image
FROM base as prod
COPY . .
EXPOSE 3000
ENTRYPOINT [ "node", "index.js" ]