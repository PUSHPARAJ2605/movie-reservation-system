/**
 * Movies Page Logic
 * Fetches movies from JSON and renders the grid with filtering
 */

document.addEventListener('DOMContentLoaded', () => {
    loadMovies();
    initFilters();
});

async function loadMovies(filterGenre = 'All') {
    const grid = document.getElementById('movies-grid');
    if (!grid) return;

    // Show loading state if needed, but we'll just clear
    grid.innerHTML = '';

    try {
        const response = await fetch('data/movies.json');
        const data = await response.json();

        const filteredMovies = filterGenre === 'All'
            ? data.movies
            : data.movies.filter(m => m.genre.includes(filterGenre));

        if (filteredMovies.length === 0) {
            grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 3rem;">No movies found for this category.</div>';
            return;
        }

        filteredMovies.forEach(movie => {
            const card = createMovieCard(movie);
            grid.appendChild(card);
        });

        // Initialize animations for cards after they are added
        animateCards();

    } catch (error) {
        console.error('Error loading movies:', error);
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--primary-red);">Failed to load movies. Please try again later.</div>';
    }
}

function createMovieCard(movie) {
    const div = document.createElement('div');
    div.className = 'movie-card';
    div.setAttribute('data-id', movie.id);

    // Placeholder SVG for image
    const placeholder = `data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22300%22%20height%3D%22400%22%20viewBox%3D%220%200%20300%20400%22%3E%3Crect%20fill%3D%22%23222%22%20width%3D%22300%22%20height%3D%22400%22%2F%3E%3Ctext%20fill%3D%22%23a3a3a3%22%20font-family%3D%22sans-serif%22%20font-size%3D%2224%22%20text-anchor%3D%22middle%22%20x%3D%22150%22%20y%3D%22200%22%3E${movie.title}%3C%2Ftext%3E%3C%2Fsvg%3E`;

    div.innerHTML = `
        <div class="movie-poster-wrapper">
            <div class="movie-rating-badge">
                <span>&#9733;</span> ${movie.rating.split('/')[0]}
            </div>
            <img src="${movie.poster}" alt="${movie.title}" class="movie-poster" onerror="this.src='${placeholder}'">
            <div class="movie-overlay">
                <p style="margin-bottom: 1.5rem; font-size: 0.9rem;">${movie.description}</p>
                <button class="btn btn-primary" onclick="proceedToBooking('${movie.id}', '${movie.title}')">Book Now</button>
            </div>
        </div>
        <div class="movie-details">
            <h3 class="movie-title">${movie.title}</h3>
            <div class="movie-meta">
                <span class="movie-genre">${movie.genre.split('/')[0]}</span>
                <span>${movie.duration}</span>
            </div>
        </div>
        <a href="javascript:void(0)" class="book-btn-float" onclick="proceedToBooking('${movie.id}', '${movie.title}')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="M12 5l7 7-7 7"></path></svg>
        </a>
    `;

    return div;
}

function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // UI Update
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Logic Update
            const genre = btn.textContent;
            loadMovies(genre);
        });
    });
}

function animateCards() {
    const cards = document.querySelectorAll('.movie-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `all 0.5s ease ${index * 0.1}s`;

        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100);
    });
}

function proceedToBooking(id, title) {
    // Save selection to state
    updateState('booking', {
        movieId: id,
        movieTitle: title
    });

    // Redirect to booking page
    window.location.href = 'booking.html';
}
