// Force scroll to top on refresh
if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}

// Clear URL hash without jumping
if (window.location.hash) {
    window.history.replaceState(null, null, ' ');
}

window.scrollTo(0, 0);

// Ensure it scrolls to top even after images load
window.addEventListener('load', () => {
    window.scrollTo(0, 0);
});

// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobile-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const closeMenu = document.getElementById('close-menu');
const mobileLinks = document.querySelectorAll('.mobile-nav-link');

function toggleMenu() {
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
}

if (mobileToggle) {
    mobileToggle.addEventListener('click', toggleMenu);
}

if (closeMenu) {
    closeMenu.addEventListener('click', toggleMenu);
}

// Close menu when clicking a link
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (mobileMenu.classList.contains('active')) {
            toggleMenu();
        }
    });
});

// Scroll Animations (Intersection Observer)
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

const animatedElements = document.querySelectorAll('.fade-in-up');
animatedElements.forEach(el => observer.observe(el));

// Slider Navigation
const slider = document.querySelector('.destinations-slider');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

if (slider && prevBtn && nextBtn) {
    nextBtn.addEventListener('click', () => {
        slider.scrollBy({ left: 350, behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
        slider.scrollBy({ left: -350, behavior: 'smooth' });
    });
}

// Navbar Scroll Effect
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.2)';
        header.style.padding = '10px 0';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        header.style.padding = '15px 0';
    }
});

// Booking Modal Logic
const modal = document.getElementById('booking-modal');
const closeModalBtn = document.getElementById('close-modal');
const bookingForm = document.getElementById('booking-form');
const bookButtons = document.querySelectorAll('.btn-primary, .btn-text'); // Targeted buttons

function openModal(e) {
    e.preventDefault();
    // Check if it's strictly a book button or link
    if (this.textContent.toLowerCase().includes('book') || this.parentElement.classList.contains('header-actions')) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    } else if (this.textContent.toLowerCase().includes('explore fleet')) {
        // Scroll to fleet section if button is "Explore Fleet"
        const fleetSection = document.getElementById('fleet');
        if (fleetSection) {
            fleetSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// specific targeting for book buttons and explore fleet to open modal or scroll
document.querySelectorAll('button.btn-primary, button.btn-outline').forEach(btn => {
    if (btn.textContent.includes('Book')) {
        btn.addEventListener('click', openModal);
    } else if (btn.textContent.includes('Explore Fleet')) {
        btn.addEventListener('click', openModal);
    }
});

// Also add for destination "Book" text buttons
document.querySelectorAll('.btn-text').forEach(btn => {
    btn.addEventListener('click', openModal);
});

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
}

// Close on click outside
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
}

// Form Submission
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const origin = document.getElementById('origin').value;
        const destination = document.getElementById('destination').value;
        const depart = document.getElementById('depart').value;

        alert(`Thank you for booking with JK Airlines!\n\nFlight Details:\nFrom: ${origin}\nTo: ${destination}\nDate: ${depart}\n\nWe will send your ticket to your email shortly.`);

        closeModal();
        bookingForm.reset();
    });
}




// First Time Offer Modal
document.addEventListener('DOMContentLoaded', () => {
    const offerModal = document.getElementById('offer-modal');
    const closeOfferBtn = document.getElementById('close-offer');
    const claimOfferBtn = document.getElementById('claim-offer');
    const declineOfferBtn = document.getElementById('decline-offer');

    // Check if user has visited before
    if (!localStorage.getItem('firstTimeVisit')) {
        // Show modal after 2 seconds
        setTimeout(() => {
            if (offerModal) {
                offerModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        }, 2000);

        // Mark as visited
        localStorage.setItem('firstTimeVisit', 'true');
    }

    // Function to apply discount to all prices
    function applyDiscount() {
        const priceElements = document.querySelectorAll('.price');
        priceElements.forEach(el => {
            // Avoid applying twice
            if (el.querySelector('.old-price')) return;

            const originalText = el.innerText; // e.g., "From $499"
            const match = originalText.match(/\$(\d+)/);

            if (match) {
                const originalPrice = parseInt(match[1]);
                const newPrice = Math.floor(originalPrice * 0.8);

                // Update HTML
                el.innerHTML = `From <span class="old-price">$${originalPrice}</span> <span class="new-price">$${newPrice}</span>`;
            }
        });
        localStorage.setItem('discountClaimed', 'true');
    }

    // Check if discount was already claimed
    if (localStorage.getItem('discountClaimed')) {
        applyDiscount();
    }

    function closeOffer() {
        if (offerModal) {
            offerModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    if (closeOfferBtn) closeOfferBtn.addEventListener('click', closeOffer);

    if (claimOfferBtn) {
        claimOfferBtn.addEventListener('click', () => {
            // Apply discount
            applyDiscount();

            // Try to copy code to clipboard
            navigator.clipboard.writeText('JKFIRST20').then(() => {
                alert('Code JKFIRST20 copied to clipboard! Prices have been updated with 20% OFF.');
            }).catch(err => {
                console.error('Failed to copy: ', err);
                alert('Prices have been updated with 20% OFF! Use code JKFIRST20.');
            });
            closeOffer();
        });
    }

    if (declineOfferBtn) declineOfferBtn.addEventListener('click', closeOffer);

    // Close on click outside
    if (offerModal) {
        offerModal.addEventListener('click', (e) => {
            if (e.target === offerModal) closeOffer();
        });
    }
});
