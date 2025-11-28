import React, { useState, useCallback } from 'react';

// --- CHILD COMPONENT ---
// We use React.memo to ensure it only re-renders if its props change.
const BookEventButton = React.memo(({ eventName, onBook }) => {
  // This log verifies if the component is re-rendering
  console.log(`[Child Render] Button for "${eventName}" is rendering...`);

  return (
    <button 
      onClick={onBook}
      style={{ margin: '10px', padding: '10px 20px', cursor: 'pointer', backgroundColor: '#e0f7fa', border: '1px solid #006064' }}
    >
      Book {eventName}
    </button>
  );
});

// --- PARENT COMPONENT: The Event Portal ---
export default function EventBookingPortal() {
  // State to track bookings
  const [bookedEvents, setBookedEvents] = useState([]);
  
  // State to force a parent re-render (to test performance)
  const [timer, setTimer] = useState(0);

  // TASK: Using useCallback to memoize the function
  const handleBookConcert = useCallback(() => {
    console.log("-> Booking Logic executed for Concert");
    setBookedEvents(prev => [...prev, "Rock Concert"]);
  }, []); // Dependency array is empty: function never changes

  const handleBookWorkshop = useCallback(() => {
    console.log("-> Booking Logic executed for Workshop");
    setBookedEvents(prev => [...prev, "Tech Workshop"]);
  }, []); // Dependency array is empty: function never changes

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Event Booking Portal</h1>
      
      {/* Simulation Section */}
      <div style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px', backgroundColor: '#f9f9f9' }}>
        <h3>Performance Test Zone</h3>
        <p>Parent Timer: {timer}</p>
        <button onClick={() => setTimer(t => t + 1)}>
          Update Parent State (Force Re-render)
        </button> 
        <p><em>Check your browser's console! Clicking above should NOT trigger the child logs below.</em></p>
      </div>

      {/* The Booking Buttons (Child Components) */}
      <div>
        <BookEventButton eventName="Rock Concert" onBook={handleBookConcert} />
        <BookEventButton eventName="Tech Workshop" onBook={handleBookWorkshop} />
      </div>

      {/* List of Booked Items */}
      <div style={{ marginTop: '20px' }}>
        <h3>Your Bookings:</h3>
        <ul>
          {bookedEvents.map((ev, index) => <li key={index}>{ev}</li>)}
        </ul>
      </div>
    </div>
  );
};