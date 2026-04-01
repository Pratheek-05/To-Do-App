# backend/Dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . ./

# final image
FROM node:22-alpine
WORKDIR /app
COPY --from=builder /app .
EXPOSE 4001
CMD ["npm", "start"]
