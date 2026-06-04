# 🥬 Mama Mboga Digital
### Kenya's Hyper-Local Vendor & Grocery Side Hustle Finder

---

## 📁 Project Structure

```
mama-mboga-digital/
│
├── index.html                  ← Homepage (hero, map, categories, featured)
│
├── pages/
│   ├── login.html              ← Customer/vendor login page
│   ├── signup.html             ← Registration (customer or vendor role)
│   └── vendors.html            ← Full browsable directory with filters
│
├── css/
│   ├── main.css                ← Global layout, hero, map, footer, buttons
│   └── components.css          ← Auth forms, modal, cards, toast, toggles
│
├── js/
│   ├── data.js                 ← Mock vendor DB + Auth helper + VendorService
│   ├── map.js                  ← Leaflet map init, markers, geolocation
│   └── app.js                  ← Modal logic, stats, search, toast, featured
│
└── backend/
    ├── server.js               ← Express REST API (Node.js)
    ├── package.json            ← Node dependencies
    ├── .env.example            ← Environment variable template
    └── README.md               ← Full API documentation
```

---

## 🚀 Quick Start

### Option A — Open directly in browser (Frontend Only)
1. Open `index.html` in any modern browser
2. Works immediately — uses localStorage for auth and mock data
3. Best opened via Live Server (VS Code extension) for proper localhost

### Option B — With Real Backend (Full Stack)
```bash
# 1. Start the backend
cd backend
cp .env.example .env          # Edit .env with your settings
npm install
npm run dev                   # Runs on http://localhost:3001

# 2. Open the frontend
# Use VS Code Live Server or any static server on port 5500
# Open index.html
```

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🗺️ Live Map | Leaflet.js map showing all vendor pins by type |
| 📍 Geolocation | "Near Me" button finds vendors closest to the user |
| 🟢 Open/Closed Toggle | Real-time status shown on map and cards |
| ⭐ Reviews & Ratings | Customers can rate and review vendors |
| 🔍 Search + Filter | Filter by type, estate, open status |
| 🔐 Auth System | Signup/Login with role selection (customer vs vendor) |
| 📱 Responsive | Mobile-first design works on all screen sizes |

---

## 🛠️ Tech Stack

### Frontend
- Vanilla HTML, CSS, JavaScript (no framework needed)
- [Leaflet.js](https://leafletjs.com/) — interactive maps
- Google Fonts (Syne + DM Sans)
- CSS custom properties, Grid, Flexbox, animations

### Backend
- Node.js + Express.js
- JWT authentication (jsonwebtoken)
- Password hashing (bcryptjs)
- CORS enabled

---

## 🔌 VS Code Tips

1. Install **Live Server** extension for hot-reload frontend
2. Install **Prettier** for code formatting
3. Install **REST Client** to test the backend API
4. Right-click `index.html` → "Open with Live Server"

---

## 📖 How the Auth Works

The frontend uses **localStorage** as a mock database so it works without any server:
- `Auth.signUp(data)` — saves user to localStorage
- `Auth.logIn(email, password)` — checks credentials
- `Auth.getUser()` — returns current logged-in user
- `Auth.logOut()` — clears session

For production, replace localStorage calls in `js/data.js` with `fetch()` calls to the backend API (see `backend/README.md`).

---

## 🌍 Expanding to Production

1. **Database**: Replace in-memory arrays in `server.js` with MongoDB (mongoose) or PostgreSQL
2. **Maps**: Replace OpenStreetMap tiles with Google Maps or Mapbox for better Kenya coverage
3. **Images**: Add real vendor photos with cloud storage (Cloudinary, AWS S3)
4. **SMS**: Integrate Africa's Talking API for Kenyan phone number verification
5. **Payments**: Add M-Pesa (Daraja API) for premium vendor listings
6. **Hosting**: Deploy frontend on Netlify/Vercel, backend on Railway/Render

---

*Made with ❤️ for Kenya's hustlers — from Mama Mbogas to Fundis.*
