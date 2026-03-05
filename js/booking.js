/**
 * Booking Page Logic
 * Handles theatre, date, and time selection
 */

document.addEventListener('DOMContentLoaded', () => {
    const state = getState();

    // 1. Verify we have a movie selected
    if (!state.booking.movieId) {
        // Check if intent was stored from Home page
        const intentId = localStorage.getItem('selectedMovieIntent');
        if (intentId) {
            localStorage.removeItem('selectedMovieIntent');
            fetchMovieAndSet(intentId);
        } else {
            // Redirect back to movies if nothing selected
            window.location.href = 'movies.html';
            return;
        }
    } else {
        renderBookingUI();
    }

    initBookingEvents();
});

async function fetchMovieAndSet(id) {
    try {
        const response = await fetch('data/movies.json');
        const data = await response.json();
        const movie = data.movies.find(m => m.id === id);
        if (movie) {
            updateState('booking', {
                movieId: movie.id,
                movieTitle: movie.title
            });
            renderBookingUI();
        } else {
            window.location.href = 'movies.html';
        }
    } catch (e) {
        console.error(e);
        window.location.href = 'movies.html';
    }
}

async function renderBookingUI() {
    const state = getState();

    // Set movie title
    const movieTitleEl = document.getElementById('selected-movie-title');
    if (movieTitleEl) movieTitleEl.textContent = state.booking.movieTitle;

    // Load Theatres
    try {
        const response = await fetch('data/theatres.json');
        const data = await response.json();

        // Populate Theatre Select
        const theatreSelect = document.getElementById('theatre-select');
        theatreSelect.innerHTML = '<option value="" disabled selected>Choose a theatre</option>';
        data.theatres.forEach(t => {
            const opt = document.createElement('option');
            opt.value = t.id;
            opt.textContent = `${t.name} (${t.location})`;
            theatreSelect.appendChild(opt);
        });

        // Populate Date Select
        const dateSelect = document.getElementById('date-select');
        dateSelect.innerHTML = '<option value="" disabled selected>Select Date</option>';
        data.dates.forEach(d => {
            const opt = document.createElement('option');
            opt.value = d;
            opt.textContent = d;
            dateSelect.appendChild(opt);
        });

        // Listen for theatre change to show times
        theatreSelect.addEventListener('change', (e) => {
            const theatre = data.theatres.find(t => t.id === e.target.value);
            renderShowtimes(theatre.showtimes);
            updateState('booking', { theatreId: theatre.id, theatreName: theatre.name });
        });

    } catch (e) {
        console.error('Error loading booking data:', e);
    }
}

function renderShowtimes(times) {
    const container = document.getElementById('showtime-container');
    const wrapper = document.getElementById('showtime-wrapper');
    if (!container || !wrapper) return;

    wrapper.style.display = 'block';
    container.innerHTML = '';

    times.forEach(time => {
        const btn = document.createElement('button');
        btn.className = 'time-slot';
        btn.textContent = time;
        btn.addEventListener('click', () => {
            // UI
            document.querySelectorAll('.time-slot').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // State
            updateState('booking', { time: time });
            checkFormValidity();
        });
        container.appendChild(btn);
    });
}

function initBookingEvents() {
    const dateSelect = document.getElementById('date-select');
    if (dateSelect) {
        dateSelect.addEventListener('change', (e) => {
            updateState('booking', { date: e.target.value });
            checkFormValidity();
        });
    }

    const nextBtn = document.getElementById('proceed-to-seats');
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (nextBtn.disabled) return;
            window.location.href = 'seat-selection.html';
        });
    }
}

function checkFormValidity() {
    const state = getState();
    const btn = document.getElementById('proceed-to-seats');
    if (!btn) return;

    const isValid = state.booking.movieId &&
        state.booking.theatreId &&
        state.booking.date &&
        state.booking.time;

    btn.disabled = !isValid;
}
