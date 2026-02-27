// Import necessary dependencies
import React, { useState, useEffect } from 'react';
import { Form, Button, Container, Alert } from 'react-bootstrap';
import axios from 'axios';

const BookingForm = ({ bookings, addBooking }) => {
    // Define states for sport, slot, name, phoneNumber, error, and bookings
    const [sport, setSport] = useState('');
    const [slot, setSlot] = useState('');
    const [name, setName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [error, setError] = useState('');

    // Create a constant array to define all possible time slots
    // The duration is for 1 hour 6AM to 11AM and 5PM to 9PM
    const ALL_SLOTS = [
        "6 AM - 7 AM",
        "7 AM - 8 AM",
        "8 AM - 9 AM",
        "9 AM - 10 AM",
        "10 AM - 11 AM",
        "5 PM - 6 PM",
        "6 PM - 7 PM",
        "7 PM - 8 PM",
        "8 PM - 9 PM",
    ];

    // Use the useEffect hook to perform actions when the component mounts
    useEffect(() => {
        // Fetch existing booking data from the API
        // API Endpoint: GET http://localhost:5000/api/bookings
        const fetchBookings = async () => {
            try {
                await axios.get('http://localhost:5000/api/bookings');
                // Update the bookings state with the fetched data (managed by parent)
                // Handle and display any errors during the API call
            } catch (err) {
                setError('Failed to load bookings.');
            }
        };
        fetchBookings();
    }, []);

    // Create a function to generate the list of slot options
    // Filter the slots that are already booked for the selected sport
    // Return options with disabled status for booked slots
    const getSlotOptions = () => {
        const bookedSlotsForSport = bookings
            .filter((b) => b.sport === sport)
            .map((b) => b.slot);

        return ALL_SLOTS.map((s) => ({
            value: s,
            label: bookedSlotsForSport.includes(s) ? `${s} (Booked)` : s,
            disabled: bookedSlotsForSport.includes(s),
        }));
    };

    // Define a function to handle form submission
    // - Validate all required fields to ensure they are filled
    // - Validate the `name` field to allow only alphabets and spaces
    // - Validate the `phoneNumber` field to allow only 10-digit numbers
    // - Make an API call to add a new booking
    // - Update the bookings state with the newly added booking
    // - Clear the form fields and reset errors on successful booking
    // - Handle and display any errors during the API call
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validate all required fields
        if (!sport || !slot || !name || !phoneNumber) {
            setError('Please fill in all fields.');
            return;
        }

        // Validate the `name` field to allow only alphabets and spaces
        const nameRegex = /^[a-zA-Z\s]+$/;
        if (!nameRegex.test(name)) {
            setError('Name should only contain alphabets and spaces.');
            return;
        }

        // Validate the `phoneNumber` field to allow only 10-digit numbers
        const phoneRegex = /^\d{10}$/;
        if (!phoneRegex.test(phoneNumber)) {
            setError('Phone number should be 10 digits.');
            return;
        }

        try {
            // API Endpoint: POST http://localhost:5000/api/bookings
            const response = await axios.post('http://localhost:5000/api/bookings', {
                sport,
                slot,
                name,
                phoneNumber,
            });

            // Update the bookings state with the newly added booking
            addBooking(response.data);

            // Clear the form fields and reset errors on successful booking
            setSport('');
            setSlot('');
            setName('');
            setPhoneNumber('');
            setError('');
        } catch (err) {
            // Handle and display any errors during the API call
            setError(err.response?.data?.error || 'Failed to create booking. Please try again.');
        }
    };

    return (
        <Container className="mt-4">
            {/* Heading for the form */}
            <h2>Book a Slot</h2>

            {/* Error message container */}
            {/* Display error messages here, if any */}
            <Alert variant="danger" style={{ display: error ? 'block' : 'none' }}>
                {error}
            </Alert>

            <Form onSubmit={handleSubmit}>
                {/* Dropdown to select a sport */}
                <Form.Group controlId="formSport">
                    <Form.Label>Sport</Form.Label>
                    <Form.Control
                        as="select"
                        value={sport}
                        onChange={(e) => {
                            setSport(e.target.value);
                            setSlot(''); // Reset slot when sport changes
                        }}
                    >
                        <option value="">Select sport</option>
                        <option value="Badminton">Badminton</option>
                        <option value="Cricket">Cricket</option>
                        <option value="Football">Football</option>
                    </Form.Control>
                </Form.Group>

                {/* Dropdown to select a time slot */}
                <Form.Group controlId="formSlot" className="mt-3">
                    <Form.Label>Slot</Form.Label>
                    <Form.Control
                        as="select"
                        value={slot}
                        onChange={(e) => setSlot(e.target.value)}
                        disabled={!sport}
                    >
                        <option value="">Select slot</option>
                        {/* Populate slot options dynamically */}
                        {/* Booked slots should be disabled */}
                        {getSlotOptions().map((option) => (
                            <option
                                key={option.value}
                                value={option.value}
                                disabled={option.disabled}
                            >
                                {option.label}
                            </option>
                        ))}
                    </Form.Control>
                </Form.Group>

                {/* Text input for user name */}
                <Form.Group controlId="formName" className="mt-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </Form.Group>

                {/* Text input for phone number */}
                <Form.Group controlId="formPhoneNumber" className="mt-3">
                    <Form.Label>Phone Number</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter your phone number"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                </Form.Group>

                {/* Submit button */}
                <Button variant="primary" type="submit" className="mt-3">
                    Book Slot
                </Button>
            </Form>
        </Container>
    );
};

export default BookingForm;
