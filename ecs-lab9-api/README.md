# FIT5032 Lab 9 ECS API

This folder contains a separate Node/Express API for deploying Lab 9 on an ECS instance without changing any existing master or worker services.

## Endpoints

- `GET /countBooks` - counts documents in the Firestore `books` collection.
- `GET /booksForSale` - returns book records with sale data for the HD custom function requirement.

## Local Run

```bash
cd ecs-lab9-api
npm install
npm start
```

Open:

```text
http://127.0.0.1:3009/countBooks
http://127.0.0.1:3009/booksForSale
```

## ECS Deployment

Use a separate directory and port so the original ECS work is untouched:

```bash
mkdir -p ~/fit5032-lab9-api
cd ~/fit5032-lab9-api
npm install --omit=dev
PORT=3009 npm start
```

If the server needs a proxy to access Google services:

```bash
HTTPS_PROXY=http://127.0.0.1:7890 PORT=3009 npm start
```

For a persistent background process:

```bash
npm install -g pm2
HTTPS_PROXY=http://127.0.0.1:7890 PORT=3009 pm2 start server.js --name fit5032-lab9-api
pm2 save
```

The Vue Cloud Functions Base URL should be:

```text
http://ECS_PUBLIC_IP:3009
```

If the ECS instance already has Nginx and HTTPS, proxy this service to a domain and use that HTTPS base URL instead.
