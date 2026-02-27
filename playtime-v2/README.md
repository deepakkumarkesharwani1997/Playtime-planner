# Playtime Planner - Sports Slot Booking

A full-stack sports slot booking application built with React and Node.js/Express.

## Project Structure

```
playtime-planner/
├── data/
│   └── bookings.json       # File-based data storage
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── BookingForm.jsx  # Home page booking form
│   │   └── BookingList.jsx  # View bookings with Edit/Delete
│   ├── App.css
│   ├── App.js
│   ├── index.css
│   └── index.js
├── package.json
├── README.md
└── server.js               # Express backend
```

## API Endpoints

| Method | Endpoint             | Description                              |
|--------|----------------------|------------------------------------------|
| GET    | /api/bookings        | Retrieve all bookings                    |
| POST   | /api/bookings        | Add new booking (sport, slot, name, phoneNumber) |
| PUT    | /api/bookings/:id    | Update name & phoneNumber only           |
| DELETE | /api/bookings/:id    | Delete a booking                         |

## Setup & Run

### Install dependencies
```bash
npm install
```

### Run both server and client simultaneously
```bash
npm start
```

This runs:
- **Backend** on `http://localhost:5000`
- **Frontend** on `http://localhost:3000`

### Run individually
```bash
# Backend only
npm run server

# Frontend only
npm run client
```

## Features

- Book slots for Badminton, Cricket, Football
- Time slots: 6AM–11AM and 5PM–9PM
- Slot dropdown disabled until sport is selected
- Booked slots shown as disabled in dropdown
- Form validations:
  - All fields required
  - Name: alphabets and spaces only
  - Phone: exactly 10 digits
- View all bookings in a table
- Edit booking (Name & Phone Number editable; Sport & Slot locked)
- Delete booking with confirmation popup
- Persistent file-based storage (`data/bookings.json`)
