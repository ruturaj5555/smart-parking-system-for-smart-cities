# Smart Parking System for Smart Cities

A complete IoT-based parking management solution for SmartBridge internship and college projects.

## Tech Stack

- **Frontend:** React 18 + TypeScript + Tailwind CSS + Framer Motion + Recharts
- **Backend:** Python Flask + SQLite
- **Design:** Glassmorphism UI, Dark/Light mode, Responsive

## Features

- Real-time parking slot monitoring (10 slots: A01-A10)
- Vehicle entry/exit management with automatic slot allocation
- Smart booking system with date-time picker
- Booking management with cancel option
- Vehicle management (active + history)
- Analytics dashboard with charts
- Admin panel
- IoT sensor simulation
- Dark/Light mode toggle
- Toast notifications
- Auto-refresh every 3-5 seconds

## Quick Start

### 1. Backend Setup

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate

pip install -r requirements.txt
python app.py
```

Backend runs at: `http://127.0.0.1:5000`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:3000`

### 3. Open Browser

```
http://localhost:3000
```

## Database

- **Type:** SQLite (auto-created on first run)
- **File:** `backend/smart_parking.db`
- **Tables:** parking_slots, vehicles, bookings, analytics
- **Pre-loaded:** 10 parking slots (A01-A10)

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/dashboard/stats` | GET | Dashboard statistics |
| `/api/slots` | GET | All parking slots |
| `/api/vehicles/entry` | POST | Record vehicle entry |
| `/api/vehicles/exit` | POST | Process vehicle exit |
| `/api/bookings` | GET/POST | Get/Create bookings |
| `/api/analytics` | GET | Analytics data |
| `/api/simulate/sensors` | POST | Simulate IoT sensors |

## Project Structure

```
smart-parking-system/
├── backend/
│   ├── app.py              # Flask API
│   └── requirements.txt    # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom hooks
│   │   ├── context/        # React contexts
│   │   ├── lib/            # Utilities & API
│   │   └── types/          # TypeScript types
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## Troubleshooting

### "Not Found" Error
- Make sure backend is running on `http://127.0.0.1:5000`
- Check if Flask server started successfully
- Verify `vite.config.ts` proxy settings

### CORS Error
- Backend already has CORS enabled
- Make sure backend URL matches proxy target

### Port Already in Use
- Change port in `backend/app.py`: `port=5001`
- Update `frontend/vite.config.ts` proxy target


