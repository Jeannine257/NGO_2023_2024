
let navbar = document.querySelector('.navbar');
let loginForm = document.querySelector('.login-form');

let menuBtn = document.querySelector('#menu-btn');
let loginBtn = document.querySelector('#login-btn');
let contactForm = document.querySelector('#contact-form');

if (menuBtn && navbar) {
    menuBtn.onclick = () => {
        navbar.classList.toggle('active');
        if (loginForm) loginForm.classList.remove('active');
    }
}

if (loginBtn) {
    loginBtn.onclick = () => {
        if (loginForm) loginForm.classList.toggle('active');
        if (navbar) navbar.classList.remove('active');
    }
}

window.onscroll = () => {
    if (loginForm) loginForm.classList.remove('active');
    if (navbar) navbar.classList.remove('active');
}

if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const fullname = document.getElementById('fullname').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        if (fullname === '' || email === '' || subject === '' || message === '') {
            alert('Please fill in all fields.');
            return;
        }

        console.log('Full Name:', fullname);
        console.log('Email:', email);
        console.log('Subject:', subject);
        console.log('Message:', message);

        alert('Message sent successfully!');
        contactForm.reset();
    });
}

