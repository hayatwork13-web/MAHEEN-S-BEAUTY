/* script.js - Interactive luxury features for Maheen's Beauty Parlor */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Scroll Reveal Animations ---
  const reveals = document.querySelectorAll('.reveal');
  
  const revealOnScroll = () => {
    reveals.forEach(reveal => {
      const windowHeight = window.innerHeight;
      const elementTop = reveal.getBoundingClientRect().top;
      const elementVisible = 120; // threshold
      
      if (elementTop < windowHeight - elementVisible) {
        reveal.classList.add('active');
      }
    });
  };
  
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Run once initially to show elements in viewport

  // --- 2. Mobile Menu Toggle ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      const icon = mobileMenuBtn.querySelector('i');
      if (icon) {
        if (mobileMenu.classList.contains('hidden')) {
          icon.setAttribute('data-lucide', 'menu');
        } else {
          icon.setAttribute('data-lucide', 'x');
        }
        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
        }
      }
    });

    mobileMenuLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) {
          icon.setAttribute('data-lucide', 'menu');
          if (typeof lucide !== 'undefined') {
            lucide.createIcons();
          }
        }
      });
    });
  }

  // --- 3. Interactive Luxury Experience Planner / Service Calculator ---
  const serviceCheckboxes = document.querySelectorAll('.service-calc-checkbox');
  const totalPriceEl = document.getElementById('calc-total-price');
  const selectedCountEl = document.getElementById('calc-selected-count');
  const selectedServicesListEl = document.getElementById('calc-selected-list');
  const calcWhatsAppBtn = document.getElementById('calc-whatsapp-btn');

  let selectedServices = [];

  const updateCalculator = () => {
    selectedServices = [];
    let totalPrice = 0;

    serviceCheckboxes.forEach(checkbox => {
      if (checkbox.checked) {
        const name = checkbox.getAttribute('data-name');
        const price = parseInt(checkbox.getAttribute('data-price'), 10);
        selectedServices.push({ name, price });
        totalPrice += price;
      }
    });

    // Update Count & Price Display
    if (selectedCountEl) selectedCountEl.textContent = selectedServices.length;
    if (totalPriceEl) totalPriceEl.textContent = 'Rs. ' + totalPrice.toLocaleString();

    // Render summary list
    if (selectedServicesListEl) {
      if (selectedServices.length === 0) {
        selectedServicesListEl.innerHTML = `
          <div class="text-gray-400 italic text-sm text-center py-4">
            No treatments selected. Build your dream experience above!
          </div>
        `;
      } else {
        selectedServicesListEl.innerHTML = selectedServices.map(service => `
          <div class="flex justify-between items-center text-sm py-1 border-b border-pink-50">
            <span class="text-charcoal font-medium">${service.name}</span>
            <span class="text-accentPink font-semibold">Rs. ${service.price.toLocaleString()}</span>
          </div>
        `).join('');
      }
    }

    // Toggle WhatsApp Button state
    if (calcWhatsAppBtn) {
      if (selectedServices.length === 0) {
        calcWhatsAppBtn.classList.add('opacity-50', 'pointer-events-none');
      } else {
        calcWhatsAppBtn.classList.remove('opacity-50', 'pointer-events-none');
      }
    }
  };

  // Attach event listeners to checkboxes
  serviceCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', (e) => {
      // Toggle CSS visual state on parent wrapper
      const wrapper = e.target.closest('.service-item-toggle');
      if (wrapper) {
        if (e.target.checked) {
          wrapper.classList.add('service-item-active');
        } else {
          wrapper.classList.remove('service-item-active');
        }
      }
      updateCalculator();
    });
  });

  // Calculate WhatsApp Action
  if (calcWhatsAppBtn) {
    calcWhatsAppBtn.addEventListener('click', () => {
      if (selectedServices.length === 0) return;

      const baseText = "Hello Maheen's Beauty Parlor,\n\nI would like to book an appointment for the following personalized beauty treatments:\n\n";
      const servicesText = selectedServices.map((s, index) => `${index + 1}. ${s.name} - Rs. ${s.price.toLocaleString()}`).join('\n');
      const totalAmount = selectedServices.reduce((sum, s) => sum + s.price, 0);
      const footerText = `\n\n*Total Estimated:* Rs. ${totalAmount.toLocaleString()}\n\nPlease let me know your availability for booking! Thank you.`;

      const fullMessage = encodeURIComponent(baseText + servicesText + footerText);
      const whatsappUrl = `https://wa.me/923332586077?text=${fullMessage}`;
      
      window.open(whatsappUrl, '_blank');
    });
  }

  // --- 4. Booking and Contact Form Handling (Redirects to WhatsApp) ---
  const contactForm = document.getElementById('contact-form');
  const appointmentForm = document.getElementById('appointment-form');

  // Contact Form Submission
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contact-name')?.value || 'Client';
      const phone = document.getElementById('contact-phone')?.value || 'N/A';
      const service = document.getElementById('contact-service')?.value || 'General Inquiry';
      const message = document.getElementById('contact-message')?.value || 'No message provided';

      const customMessage = `Hello Maheen's Beauty Parlor,\n\nI have submitted a query through your website:\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Desired Service:* ${service}\n*Message:* ${message}\n\nPlease get back to me. Thank you!`;
      
      const encodedMsg = encodeURIComponent(customMessage);
      const whatsappUrl = `https://wa.me/923332586077?text=${encodedMsg}`;
      
      window.open(whatsappUrl, '_blank');
    });
  }

  // Hero Quick Booking Form
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('book-name')?.value || 'Client';
      const phone = document.getElementById('book-phone')?.value || 'N/A';
      const treatment = document.getElementById('book-treatment')?.value || 'Bridal Makeover / General Appointment';
      const date = document.getElementById('book-date')?.value || 'Soonest Available';
      const notes = document.getElementById('book-notes')?.value || 'None';

      const customMessage = `Hello Maheen's Beauty Parlor,\n\nI would like to book an appointment with your specialists:\n\n*Client Name:* ${name}\n*Phone & WhatsApp:* ${phone}\n*Preferred Treatment:* ${treatment}\n*Desired Date:* ${date}\n*Additional Notes:* ${notes}\n\nPlease confirm availability for this slot. Thank you!`;
      
      const encodedMsg = encodeURIComponent(customMessage);
      const whatsappUrl = `https://wa.me/923332586077?text=${encodedMsg}`;
      
      window.open(whatsappUrl, '_blank');
    });
  }

  // Initialize Calculator on start
  updateCalculator();
});
