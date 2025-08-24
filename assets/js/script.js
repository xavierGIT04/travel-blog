// Get the navigation toggle button and the navigation menu
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');

// Add a click event listener to the toggle button
navToggle.addEventListener('click', () => {
    // When the button is clicked, toggle the 'active' class on the navigation menu
    mainNav.classList.toggle('active');
});

// --- Form Validation for Contact Page ---

// Get the form and the input fields
const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

// Add a submit event listener to the form
contactForm.addEventListener('submit', (e) => {
    // Prevent the default form submission (so the page doesn't reload)
    e.preventDefault();

    // Simple validation: check if fields are empty
    if (nameInput.value === '' || emailInput.value === '' || messageInput.value === '') {
        alert('Please fill out all fields before submitting.');
    } else {
        // If all fields are filled, show a success message
        alert('Thank you! Your message has been sent.');
        // Here you would normally send the data to a server
        // For this project, we'll just clear the form
        contactForm.reset();
    }
});