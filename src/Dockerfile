FROM node:20-alpine

# Diretório de trabalho
WORKDIR /app

# Copia apenas os manifests primeiro (cache do npm)
COPY package*.json ./

RUN npm install 

# Copia o restante do código
COPY . .

# Expõe a porta usada pela aplicação
EXPOSE 3333

# Executa a aplicação
CMD ["node", "server.js"]

