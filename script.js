// Mobile menu toggle
function toggleMenu() {
    const nav = document.querySelector('nav');
    nav.classList.toggle('show');
}

// FAQ toggle
function toggleFAQ(element) {
    const answer = element.nextElementSibling;
    const icon = element.querySelector('.toggle-icon');
    
    if (answer.classList.contains('active')) {
        answer.classList.remove('active');
        icon.textContent = '+';
    } else {
        // Close other FAQs
        document.querySelectorAll('.faq-answer').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelectorAll('.toggle-icon').forEach(item => {
            item.textContent = '+';
        });
        
        answer.classList.add('active');
        icon.textContent = '−';
    }
}

// WhatsApp Form Handler
function sendToWhatsApp(event) {
    event.preventDefault();
    
    // Get form data
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validate
    if (!name || !phone) {
        alert('Please fill in all required fields (*)');
        return;
    }
    
    // Build WhatsApp message
    let whatsappMessage = `*New Service Booking*\n\n`;
    whatsappMessage += `📌 *Name:* ${name}\n`;
    whatsappMessage += `📞 *Phone:* ${phone}\n`;
    if (email) whatsappMessage += `📧 *Email:* ${email}\n`;
    if (message) whatsappMessage += `📝 *Message:* ${message}\n`;
    whatsappMessage += `\n✅ *Booking from Sky Cleaning Enterprise Website*`;
    
    // WhatsApp number (replace with your actual number)
    const whatsappNum = '60102910871'; 
    
    // Open WhatsApp via direct navigation(bypasses pop-up blockers)
    const whatsappUrl = `https://wa.me/${60102910871}?text=${encodeURIComponent(whatsappMessage)}`;
    window.location.href = whatsappUrl;

    // Optional: Show success message
    alert('✅ Opening WhatsApp to complete your booking!');
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            const nav = document.querySelector('nav');
            if (nav.classList.contains('show')) {
                nav.classList.remove('show');
            }
        }
    });
});

// Close mobile menu on outside click
document.addEventListener('click', function(event) {
    const nav = document.querySelector('nav');
    const hamburger = document.querySelector('.hamburger');
    if (!nav.contains(event.target) && !hamburger.contains(event.target)) {
        nav.classList.remove('show');
    }
});