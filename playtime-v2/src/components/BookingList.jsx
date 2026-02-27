import React, { useEffect, useState } from 'react';
import { Table, Button, Container, Modal, Form, Alert } from 'react-bootstrap';
import axios from 'axios';

const BookingList = () => {
    // Define state variables to manage booking list, modal visibility, error messages, and form inputs
    const [bookingList, setBookingList] = useState([]); // State to store bookings
    const [showEditModal, setShowEditModal] = useState(false); // State to toggle edit modal
    const [currentBooking, setCurrentBooking] = useState(null); // State to store booking being edited
    const [editForm, setEditForm] = useState({ name: '', phoneNumber: '' }); // State to store edit form data
    const [error, setError] = useState(''); // State to store error messages

    // Fetch bookings from an API endpoint and populate the booking list.
    // API Endpoint: GET http://localhost:5000/api/bookings
    useEffect(() => {
        // Implement logic to fetch booking data and set it to the bookingList state.
        const fetchBookings = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/bookings');
                setBookingList(response.data);
            } catch (err) {
                setError('Failed to load bookings.');
            }
        };
        fetchBookings();
    }, []);

    // Define a function to handle the 'Edit' button click and populate the edit modal with booking
    const handleEditClick = (booking) => {
        // Logic: Populate currentBooking and editForm states and open the modal.
        setCurrentBooking(booking);
        setEditForm({ name: booking.name, phoneNumber: booking.phoneNumber });
        setError('');
        setShowEditModal(true);
    };

    // Define a function to handle the 'Delete' button click for a booking.
    // API Endpoint: DELETE http://localhost:5000/api/bookings/:id
    const handleDeleteClick = async (id) => {
        // Logic: Confirm deletion, call the API to delete the booking, and update the booking list state
        const confirmed = window.confirm('Are you sure you want to delete this booking?');
        if (!confirmed) return;

        try {
            await axios.delete(`http://localhost:5000/api/bookings/${id}`);
            setBookingList((prev) => prev.filter((b) => b.id !== id));
        } catch (err) {
            setError('Failed to delete booking.');
        }
    };

    // Handle form input changes for the edit form.
    const handleEditFormChange = (e) => {
        // Logic: Update the editForm state with the input field changes.
        const { name, value } = e.target;
        setEditForm((prev) => ({ ...prev, [name]: value }));
    };

    // Submit the edit form data to update the booking.
    // API Endpoint: PUT http://localhost:5000/api/bookings/:id
    const handleEditFormSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Logic: Validate input, call the API to update the booking, and update the booking list state
        const nameRegex = /^[a-zA-Z\s]+$/;
        if (!editForm.name || !nameRegex.test(editForm.name)) {
            setError('Name should only contain alphabets and spaces.');
            return;
        }

        const phoneRegex = /^\d{10}$/;
        if (!editForm.phoneNumber || !phoneRegex.test(editForm.phoneNumber)) {
            setError('Phone number should be 10 digits.');
            return;
        }

        try {
            const response = await axios.put(
                `http://localhost:5000/api/bookings/${currentBooking.id}`,
                {
                    name: editForm.name,
                    phoneNumber: editForm.phoneNumber,
                }
            );

            // Update the booking list with the updated data
            setBookingList((prev) =>
                prev.map((b) => (b.id === currentBooking.id ? response.data : b))
            );

            setShowEditModal(false);
            setCurrentBooking(null);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to update booking.');
        }
    };

    return (
        <Container className="mt-4">
            <h2>Current Bookings</h2>

            {/* Display an error message using Bootstrap Alert if an error occurs. */}
            {error && <Alert variant="danger">{error}</Alert>}

            {/* Render a table to display the list of bookings. */}
            <Table striped bordered hover>
                <thead>
                    <tr>
                        <th>Sport</th>
                        <th>Slot</th>
                        <th>Name</th>
                        <th>Phone Number</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {/* Conditionally render table rows based on whether bookings exist. */}
                    {bookingList.length === 0 ? (
                        <tr>
                            <td colSpan="5" className="text-center">
                                No bookings available
                            </td>
                        </tr>
                    ) : (
                        bookingList.map((booking) => (
                            <tr key={booking.id}>
                                {/* Populate each row with booking details. */}
                                <td>{/* Sport Name */}{booking.sport}</td>
                                <td>{/* Slot Time */}{booking.slot}</td>
                                <td>{/* Booking Name */}{booking.name}</td>
                                <td>{/* Phone Number */}{booking.phoneNumber}</td>
                                <td>
                                    {/* Add 'Edit' and 'Delete' buttons with event handlers. */}
                                    <Button variant="warning" onClick={() => handleEditClick(booking)}>
                                        Edit
                                    </Button>{' '}
                                    <Button variant="danger" onClick={() => handleDeleteClick(booking.id)}>
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </Table>

            {/* Implement a modal to edit booking details. */}
            <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Edit Booking</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {/* Display error messages inside the modal if validation fails. */}
                    {error && <Alert variant="danger">{error}</Alert>}

                    <Form onSubmit={handleEditFormSubmit}>
                        <Form.Group controlId="formSport">
                            <Form.Label>Sport</Form.Label>
                            {/* Render a disabled dropdown to display the sport name. */}
                            <Form.Control
                                as="select"
                                name="sport"
                                value={currentBooking?.sport || ''}
                                disabled
                            >
                                <option value={currentBooking?.sport}>{currentBooking?.sport}</option>
                            </Form.Control>
                        </Form.Group>

                        <Form.Group controlId="formSlot">
                            <Form.Label>Slot</Form.Label>
                            {/* Render a disabled dropdown to display the booking slot. */}
                            <Form.Control
                                as="select"
                                name="slot"
                                value={currentBooking?.slot || ''}
                                disabled
                            >
                                <option value="">Select a slot</option>
                                <option value={currentBooking?.slot}>{currentBooking?.slot}</option>
                            </Form.Control>
                        </Form.Group>

                        <Form.Group controlId="formName">
                            <Form.Label>Name</Form.Label>
                            {/* Render an input field for editing the name. */}
                            <Form.Control
                                type="text"
                                name="name"
                                value={editForm.name}
                                onChange={handleEditFormChange}
                                required
                            />
                        </Form.Group>

                        <Form.Group controlId="formPhoneNumber">
                            <Form.Label>Phone Number</Form.Label>
                            {/* Render an input field for editing the phone number. */}
                            <Form.Control
                                type="text"
                                name="phoneNumber"
                                value={editForm.phoneNumber}
                                onChange={handleEditFormChange}
                                required
                            />
                        </Form.Group>

                        {/* Add a button to submit the form and save changes. */}
                        <Button variant="primary" type="submit" className="mt-3">
                            Save Changes
                        </Button>
                    </Form>
                </Modal.Body>
            </Modal>
        </Container>
    );
};

export default BookingList;
