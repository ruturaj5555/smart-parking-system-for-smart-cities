# 🚗 Smart Parking System for Smart Cities

<sub>by Ruturaj Patil</sub>

An end-to-end IoT-powered parking management platform built to demonstrate how smart cities can monitor, allocate, and optimize parking infrastructure in real time. Developed as part of the SmartBridge internship program and extended as a personal/college project.

---

## 📌 Overview

Urban parking is one of the most overlooked yet impactful problems in growing cities — studies estimate that drivers in congested areas can spend a significant chunk of their commute simply circling in search of a free spot, adding to traffic, fuel waste, and emissions. This project tackles that problem on a smaller, simulated scale: a digital twin of a parking lot that tracks slot occupancy through simulated IoT sensors, lets users book and manage spaces ahead of time, and gives administrators a live analytics view of how the lot is being used.

The goal was to build something that *feels* production-grade — clean UI, sensible API design, and a data layer that could realistically be swapped for live hardware sensors in the future.

---

## ✨ Highlights

- **Live occupancy tracking** across 10 simulated slots (A01–A10), refreshed automatically every few seconds
- **Entry/exit workflow** with automatic slot assignment, so vehicles are matched to free spaces without manual input
- **Advance booking** through a date-and-time picker, with the ability to view and cancel reservations
- **Vehicle history** — a running log of every vehicle that has used the lot, active or past
- **Analytics dashboard** with charts summarizing usage trends and peak hours
- **Admin controls** for overseeing slots, bookings, and vehicle records from one place
- **Simulated IoT layer** that mimics sensor pings, so the system behaves like a real hardware-backed deployment
- **Dark / light theme toggle** for accessibility and user preference
- **Toast-based notifications** for instant feedback on every action

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, TypeScript, Tailwind CSS, Framer Motion, Recharts |
| **Backend** | Python (Flask) |
| **Database** | SQLite |
| **UI/UX** | Glassmorphism design language, fully responsive, dark/light mode |

---

## 🚀 Getting Started

### Prerequisites
- Python 3.9+
- Node.js 16+ and npm
- Git

### 1. Clone the repository
```bash
git clone https://github.com/ruturaj5555/smart-parking-system-for-smart-cities.git
cd smart-parking-system-for-smart-cities
```

### 2. Set up the backend
```bash
cd backend
python -m venv venv

# Activate the virtual environment
venv\Scripts\activate        # Windows
source venv/bin/activate     # macOS / Linux

pip install -r requirements.txt
python app.py
```
The API server will start at **http://127.0.0.1:5000**

### 3. Set up the frontend
Open a new terminal window for this step:
```bash
cd frontend
npm install
npm run dev
```
The web app will be available at **http://localhost:3000**

### 4. Launch the app
Visit `http://localhost:3000` in your browser and you're in.

---

## 🗄️ Database

The app uses **SQLite** for simplicity and zero-configuration setup — the database file is generated automatically on the first run.

| Detail | Value |
|---|---|
| File location | `backend/smart_parking.db` |
| Tables | `parking_slots`, `vehicles`, `bookings`, `analytics` |
| Seed data | 10 parking slots pre-loaded (A01–A10) |

---

## 🔌 API Reference

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/dashboard/stats` | `GET` | Fetch summary statistics for the dashboard |
| `/api/slots` | `GET` | Retrieve the status of every parking slot |
| `/api/vehicles/entry` | `POST` | Log a new vehicle entering the lot |
| `/api/vehicles/exit` | `POST` | Process and record a vehicle's exit |
| `/api/bookings` | `GET / POST` | Fetch existing bookings or create a new one |
| `/api/analytics` | `GET` | Pull usage data for charts and trends |
| `/api/simulate/sensors` | `POST` | Trigger a simulated IoT sensor reading |

---

## 📁 Project Structure

```
smart-parking-system-for-smart-cities/
├── backend/
│   ├── app.py              # Flask application & API routes
│   └── requirements.txt    # Python package dependencies
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable UI building blocks
│   │   ├── pages/          # Top-level page views
│   │   ├── hooks/          # Custom React hooks
│   │   ├── context/        # Global state via React Context
│   │   ├── lib/            # API clients & helper utilities
│   │   └── types/          # Shared TypeScript types
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

---

## 🩹 Troubleshooting

**"Not Found" errors**
- Confirm the backend is actually running on `http://127.0.0.1:5000`
- Check the terminal for confirmation that Flask started without errors
- Double-check the proxy settings inside `vite.config.ts`

**CORS issues**
- CORS support is already built into the backend
- Make sure the frontend's proxy target exactly matches the backend's URL

**Port conflicts**
- Change the Flask port inside `backend/app.py` (e.g. `port=5001`)
- Update the matching proxy target in `frontend/vite.config.ts` to stay in sync

---

## 🔭 Future Enhancements

- Integration with real ultrasonic/IR sensors over MQTT for genuine live data
- License plate recognition (LPR) for automated entry/exit logging
- Mobile app companion built with React Native
- Payment gateway integration for paid parking zones
- Multi-lot support for managing several parking locations from one dashboard

---

## 🤝 Contributing

This started as a learning project, but suggestions and pull requests are welcome. If you spot a bug or have an idea for an improvement, feel free to open an issue or fork the repo and submit a PR.

---

## 📄 License

This project is open for educational and personal use. Feel free to explore, modify, and build on it.

---

## 🙋 Author

**Ruturaj Patil**
Built as part of the SmartBridge internship program and college coursework on IoT-based smart city solutions.
