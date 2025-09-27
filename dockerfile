FROM node:18-alpine

RUN apt-get update && apt-get install -y ffmpeg && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev || npm install --omit=dev
COPY . .

RUN mkdir -p uploads outputs

EXPOSE 8000
CMD ["npm","start"]