FROM node:24
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install --legacy-peer-deps
COPY . .
USER node
CMD ["npm", "start"]
