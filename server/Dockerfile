FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci --omit=dev

COPY src ./src
RUN mkdir -p public/temp

EXPOSE 3000

CMD ["npm", "start"]
