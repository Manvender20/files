# ✂️ Snip — URL Shortener

A full-stack URL Shortener built with **Node.js**, **Express.js**, and **MongoDB**, following the **MVC pattern**.

---

## 📁 Project Structure

```
url-shortener/
├── controllers/
│   └── urlController.js     # Business logic (shorten, redirect, analytics)
├── models/
│   └── Url.js               # Mongoose schema/model
├── routes/
│   └── urlRoutes.js         # Express route definitions
├── public/
│   └── index.html           # Frontend (HTML + CSS + JS)
├── .env                     # Environment variables
├── server.js                # App entry point
├── package.json
└── README.md
```

---

## 🚀 Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
Edit `.env`:
```
MONGO_URI=mongodb://localhost:27017/urlshortener
PORT=3000
BASE_URL=http://localhost:3000
```
> For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

### 3. Start the server
```bash
# Production
npm start

# Development (auto-reload with nodemon)
npm run dev
```

### 4. Open in browser
```
http://localhost:3000
```

---

## 📡 API Endpoints

| Method | Endpoint               | Description                        |
|--------|------------------------|------------------------------------|
| POST   | `/shorten`             | Shorten a URL                      |
| GET    | `/:shortId`            | Redirect to original URL           |
| GET    | `/analytics/:shortId`  | Get click count & visit timestamps |

### POST /shorten
**Request:**
```json
{ "originalUrl": "https://example.com/very/long/url" }
```
**Response:**
```json
{
  "shortUrl": "http://localhost:3000/aB3xZ9",
  "shortId": "aB3xZ9",
  "originalUrl": "https://example.com/very/long/url",
  "alreadyExists": false
}
```

### GET /analytics/:shortId
**Response:**
```json
{
  "shortId": "aB3xZ9",
  "originalUrl": "https://example.com/very/long/url",
  "totalClicks": 5,
  "visitHistory": ["2024-01-15T10:23:00.000Z", "..."],
  "createdAt": "2024-01-15T09:00:00.000Z"
}
```

---

## ✨ Features
- ✅ Shorten any valid URL
- ✅ Redirect via short ID
- ✅ Visit tracking with timestamps
- ✅ Analytics endpoint
- ✅ Duplicate URL detection
- ✅ Copy-to-clipboard button
- ✅ Client + server-side URL validation
- ✅ Clean MVC architecture
- ✅ Async/await throughout
- ✅ Error handling

---

## 🛠 Tech Stack
- **Node.js** + **Express.js** — Server
- **MongoDB** + **Mongoose** — Database
- **nanoid** — Short ID generation
- **valid-url** — URL validation
- **dotenv** — Environment config
