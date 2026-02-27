import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Link,
  Navigate,
} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Navbar, Nav } from "react-bootstrap";
import BookingForm from "./components/BookingForm";
import BookingList from "./components/BookingList";
import "./App.css";

function App() {
  // Manage bookings state
  const [bookings, setBookings] = useState([]);

  // Function to add a new booking
  const addBooking = (newBooking) => {
    setBookings((prev) => [...prev, newBooking]);
  };

  return (
    <Router>
      {/* Q1: Create a Navbar with the title 'Playtime Planner' (do not add or alter the classes) */}
      <Navbar bg="dark" variant="dark">
        <Container>
          <Navbar.Brand to="/">Playtime Planner</Navbar.Brand>
          <Nav className="me-auto">
            {/* Define this route should lead to Home */}
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>
            {/* Define this route should lead View Bookings */}
            <Nav.Link as={Link} to="/bookings">
              View Bookings
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container>
        <Routes>
          <Route path="/" element={<BookingForm bookings={bookings} addBooking={addBooking} />} />
          <Route path="/bookings" element={<BookingList bookings={bookings} setBookings={setBookings} />} />
          {/* Add a redirect route if needed */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
