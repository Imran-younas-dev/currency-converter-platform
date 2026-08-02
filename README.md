# Currency Converter Platform

A full-stack currency converter application built with **Next.js** and **NestJS** that allows users to convert currencies using real-time exchange rates from the Free Currency API.

The application stores conversion history locally, provides a responsive mobile-first user interface, and securely accesses the external API through a backend service.

---

## ✨ Features

### Core Features

- Convert between all supported currencies
- Dynamic currency list from the API
- Secure backend integration using NestJS
- Persistent conversion history
- Display conversion date and time
- Responsive mobile-first design
- Loading indicators during API requests
- Error handling for failed requests
- Functional React components
- React Hooks

### Bonus Feature

- Historical exchange rate conversion
- Convert currencies using a selected historical date

---

## 🏗 Tech Stack

### Frontend

- Next.js
- React
- TypeScript
- Bootstrap

### Backend

- NestJS
- TypeScript
- Axios
- ConfigModule

### External API

- Free Currency API

---

## 📁 Project Structure

```
currency-converter-platform/
│
├── frontend/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   ├── utils/
│   ├── types/
│   ├── styles/
│   └── pages/
│
├── backend/
│   ├── src/
│   │   ├── currency/
│   │   ├── common/
│   │   ├── config/
│   │   └── app.module.ts
│   └── .env.example
│
└── README.md
```

---

## 🚀 Getting Started

### Clone Repository

```bash
git clone https://github.com/<your-username>/currency-converter-platform.git

cd currency-converter-platform
```

---

## Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file.

```env
PORT=3001

FREE_CURRENCY_API_KEY=YOUR_API_KEY

FREE_CURRENCY_API_URL=https://api.freecurrencyapi.com/v1
```

Run backend

```bash
npm run start:dev
```

---

## Frontend Setup

```bash
cd frontend

npm install
```

Create `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

Run frontend

```bash
npm run dev
```

---

## 📌 API Endpoints

### Get Supported Currencies

```
GET /currency/currencies
```

### Convert Currency

```
GET /currency/convert
```

Query Parameters

```
baseCurrency
targetCurrency
amount
```

---

### Historical Conversion

```
GET /currency/historical
```

Query Parameters

```
baseCurrency
targetCurrency
amount
date
```

---

## 📱 Responsive Design

The application follows a mobile-first approach and is optimized for:

- Mobile
- Tablet
- Desktop

---

## 💾 Conversion History

Each successful conversion stores:

- Amount
- Base Currency
- Target Currency
- Exchange Rate
- Converted Amount
- Date
- Time

The history persists after page refresh using browser storage.

---

## ⚙️ Engineering Practices

- Functional Components
- React Hooks
- Separation of Concerns
- Reusable Components
- API Service Layer
- Custom Hooks
- Environment Variables
- Type Safety
- Clean Folder Structure
- Responsive Design
- Error Handling
- Loading States

---

## 🔒 Security

- API key stored securely on the backend
- Frontend communicates only with the NestJS backend
- Environment variables used for sensitive configuration

---

## 📦 Future Improvements

- Server-side persistence
- Authentication
- Favorite currencies
- Currency charts
- Conversion analytics
- Offline support
- Dark mode
- Internationalization (i18n)

---

## 🌐 Deployment

### Frontend

Deployed on:

```
(Add deployment URL)
```

### Backend

Deployed on:

```
(Add deployment URL)
```

---

## 👨‍💻 Author

**Imran Younas**

GitHub:

```
https://github.com/<your-username>
```

---

## 📄 License

This project was created as part of a technical assessment and is intended for demonstration purposes.