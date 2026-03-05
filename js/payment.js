/**
 * Payment Page Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    const state = getState();

    if (!state.booking.seats.length) {
        window.location.href = 'seat-selection.html';
        return;
    }

    renderSummary();
    setupFormListeners();
    setupMethodSwitching();
});

function setupMethodSwitching() {
    const btns = document.querySelectorAll('.method-btn');
    const views = document.querySelectorAll('.payment-view');

    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            const method = btn.getAttribute('data-method');

            // Toggle active button
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Toggle views
            views.forEach(v => v.style.display = 'none');
            document.getElementById(`${method}-payment-view`).style.display = 'block';
        });
    });
}

function renderSummary() {
    const state = getState();
    const summaryContainer = document.getElementById('order-summary-content');
    if (!summaryContainer) return;

    summaryContainer.innerHTML = `
        <div class="summary-item">
            <span>Movie</span>
            <span>${state.booking.movieTitle}</span>
        </div>
        <div class="summary-item">
            <span>Cinema</span>
            <span>${state.booking.theatreName}</span>
        </div>
        <div class="summary-item">
            <span>Date & Time</span>
            <span>${state.booking.date} | ${state.booking.time}</span>
        </div>
        <div class="summary-item">
            <span>Seats (${state.booking.seats.length})</span>
            <span>${state.booking.seats.join(', ')}</span>
        </div>
        <div class="summary-item">
            <span>Subtotal</span>
            <span>${formatCurrency(state.booking.totalPrice)}</span>
        </div>
        <div class="summary-item">
            <span>Convenience Fee</span>
            <span>$1.50</span>
        </div>
        <div class="summary-total">
            <span>Total Payable</span>
            <span>${formatCurrency(state.booking.totalPrice + 1.5)}</span>
        </div>
    `;
}

function setupFormListeners() {
    const cardInput = document.getElementById('card-number');
    const expiryInput = document.getElementById('card-expiry');
    const nameInput = document.getElementById('card-name');

    // Visual Updates
    cardInput.addEventListener('input', (e) => {
        let val = Validation.formatCardNumber(e.target.value);
        e.target.value = val;
        document.getElementById('viz-card-number').textContent = val || '#### #### #### ####';
    });

    expiryInput.addEventListener('input', (e) => {
        let val = Validation.formatExpiry(e.target.value);
        e.target.value = val;
        document.getElementById('viz-card-expiry').textContent = val || 'MM/YY';
    });

    nameInput.addEventListener('input', (e) => {
        document.getElementById('viz-card-name').textContent = e.target.value || 'YOUR NAME';
    });

    // Final Submission
    const form = document.getElementById('payment-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (validateForm()) {
            processPayment();
        }
    });
}

function validateForm() {
    let isValid = true;

    const fields = [
        { id: 'card-name', validate: Validation.isNotEmpty },
        { id: 'card-email', validate: Validation.isEmail },
        { id: 'card-number', validate: Validation.isCardNumber },
        { id: 'card-expiry', validate: Validation.isExpiry },
        { id: 'card-cvv', validate: Validation.isCVV }
    ];

    fields.forEach(field => {
        const input = document.getElementById(field.id);
        const group = input.closest('.form-group');
        if (!field.validate(input.value)) {
            group.classList.add('invalid');
            isValid = false;
        } else {
            group.classList.remove('invalid');
        }
    });

    return isValid;
}

function processPayment(method = 'card') {
    const activeView = document.getElementById(`${method}-payment-view`) || document.getElementById('card-payment-view');
    const btn = activeView.querySelector('.pay-btn');
    if (!btn) return;

    btn.disabled = true;
    btn.innerHTML = '<div class="loader" style="width:20px; height:20px; border-width:2px; margin:0 auto;"></div>';

    // Save basic user info if available from card form
    if (method === 'card') {
        const name = document.getElementById('card-name').value;
        const email = document.getElementById('card-email').value;
        updateState('user', { name, email });
    } else {
        // Mock data for other methods
        updateState('user', { name: 'Valued Customer', email: 'guest@cinebook.com' });
    }

    // Simulate Network Delay
    setTimeout(() => {
        window.location.href = 'confirmation.html';
    }, 2000);
}
