# Frontend build image using Node.js
FROM node:22-alpine

WORKDIR /app

# Copies dependency manifests
COPY package.json package-lock.json ./

# Installs dependencies
RUN npm install

# Copies application source code
COPY . .

# Exposes Vite development server port
EXPOSE 5173

# Starts Vite dev server with external host access
CMD ["npm", "run", "dev", "--", "--host"]
