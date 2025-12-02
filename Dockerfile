FROM node:latest

RUN ls -alh

WORKDIR /app

COPY ["package.json", "./"]

RUN ls -alh

RUN npm install

RUN ls -alh

COPY . .

RUN ls -alh

ENV PORT=3230

EXPOSE 3235

RUN ls -alh

CMD ["npm", "start"]
