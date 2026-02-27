const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid'); // Import UUID for generating unique IDs

const app = express();
const port = 5000; // Port for the backend server

app.use(cors()); // Enable CORS
app.use(bodyParser.json());

// Path to the data file
const dataFilePath = path.join(__dirname, 'data', 'bookings.json');

// Utility function to read data from file
const readDataFromFile = () => {
    if (fs.existsSync(dataFilePath)) {
        const data = fs.readFileSync(dataFilePath, 'utf-8');
        return JSON.parse(data);
    }
    return [];
};

// Utility function to write data to file
const writeDataToFile = (data) => {
    fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2));
};

// GET endpoint to retrieve bookings
app.get('/api/bookings', (req, res) => {
    const bookings = readDataFromFile();
    res.json(bookings);
});

// POST endpoint to add a new booking
app.post('/api/bookings', (req, res) => {
    const { sport, slot, name, phoneNumber } = req.body;

    if (!sport || !slot || !name || !phoneNumber) {
        return res.status(400).json({ error: 'Sport, slot, name, and phone number are required' });
    }

    const bookings = readDataFromFile();
    const newBooking = {
        id: uuidv4(), // Generate a unique ID
        sport,
        slot,
        name,
        phoneNumber
    };

    bookings.push(newBooking);
    writeDataToFile(bookings);
    res.status(201).json(newBooking);
});

// PUT endpoint to update a booking
app.put('/api/bookings/:id', (req, res) => {
    const id = req.params.id;
    const { name, phoneNumber } = req.body;

    // Validate that only name and phoneNumber are provided
    if (name === undefined || phoneNumber === undefined) {
        return res.status(400).json({ error: 'Name and phone number are required' });
    }

    const bookings = readDataFromFile();
    const index = bookings.findIndex(b => b.id === id);

    if (index !== -1) {
        // Update only the name and phoneNumber, keeping the existing sport and slot
        bookings[index] = { ...bookings[index], name, phoneNumber };
        writeDataToFile(bookings);
        res.json(bookings[index]);
    } else {
        res.status(404).json({ error: 'Booking not found' });
    }
});

// DELETE endpoint to delete a booking
app.delete('/api/bookings/:id', (req, res) => {
    const id = req.params.id;
    const bookings = readDataFromFile();
    const newBookings = bookings.filter(b => b.id !== id);

    if (newBookings.length === bookings.length) {
        return res.status(404).json({ error: 'Booking not found' });
    }

    writeDataToFile(newBookings);
    res.status(204).send();
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
