/**
 * Seat Selection Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    const state = getState();

    // Check if we have booking data
    if (!state.booking.movieId || !state.booking.time) {
        window.location.href = 'booking.html';
        return;
    }

    renderHeaderInfo();
    generateSeats();
    updateUI();
});

function renderHeaderInfo() {
    const state = getState();
    document.getElementById('movie-info').innerHTML = `
        <h2 style="color:var(--primary-red)">${state.booking.movieTitle}</h2>
        <p style="color:var(--text-muted)">${state.booking.theatreName} | ${state.booking.date} at ${state.booking.time}</p>
    `;
}

function generateSeats() {
    const container = document.getElementById('seats-container');
    if (!container) return;

    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const seatsPerRow = 12;

    container.innerHTML = '';

    rows.forEach(rowLetter => {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'row';

        for (let i = 1; i <= seatsPerRow; i++) {
            const seatId = `${rowLetter}${i}`;
            const seat = document.createElement('div');
            seat.className = 'seat';
            seat.id = seatId;
            seat.title = `Seat ${seatId}`;

            // Randomly mark some as booked for realism
            if (Math.random() < 0.15) {
                seat.classList.add('booked');
            }

            seat.addEventListener('click', () => toggleSeat(seat, seatId));

            rowDiv.appendChild(seat);

            // Add an aisle in the middle
            if (i === 4 || i === 8) {
                const aisle = document.createElement('div');
                aisle.style.width = '30px';
                rowDiv.appendChild(aisle);
            }
        }
        container.appendChild(rowDiv);
    });
}

function toggleSeat(seatEl, id) {
    if (seatEl.classList.contains('booked')) return;

    seatEl.classList.toggle('selected');

    const state = getState();
    let selectedSeats = [...state.booking.seats];

    if (seatEl.classList.contains('selected')) {
        selectedSeats.push(id);
    } else {
        selectedSeats = selectedSeats.filter(s => s !== id);
    }

    // Sort seats for display (A1, A2, B1...)
    selectedSeats.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    const totalPrice = selectedSeats.length * state.booking.ticketPrice;

    updateState('booking', {
        seats: selectedSeats,
        totalPrice: totalPrice
    });

    updateUI();
}

function updateUI() {
    const state = getState();
    const seatDisplay = document.getElementById('selected-seats-display');
    const priceDisplay = document.getElementById('total-price-text');
    const nextBtn = document.getElementById('proceed-to-payment');

    if (state.booking.seats.length > 0) {
        seatDisplay.textContent = state.booking.seats.join(', ');
        priceDisplay.textContent = `$${state.booking.totalPrice.toFixed(2)}`;
        nextBtn.disabled = false;
    } else {
        seatDisplay.textContent = 'None';
        priceDisplay.textContent = '$0.00';
        nextBtn.disabled = true;
    }
}

function proceedToPayment() {
    window.location.href = 'payment.html';
}
