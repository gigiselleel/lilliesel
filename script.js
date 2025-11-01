document.addEventListener('DOMContentLoaded', () => {
    // 1. Inisialisasi ScrollReveal untuk Animasi
    // Ini memberikan animasi "reveal" yang halus saat di-scroll
    const sr = ScrollReveal({
        duration: 900,
        delay: 50,
        distance: '20px',
        easing: 'cubic-bezier(.5, 0, 0, 1)',
        origin: 'bottom',
        reset: false
    });

    // Menerapkan reveal pada elemen-elemen penting
    sr.reveal('.subtitle', { origin: 'top', delay: 200 });
    sr.reveal('.hero h1', { delay: 300, distance: '30px' });
    sr.reveal('.hero p', { delay: 400 });
    sr.reveal('.btn', { delay: 500, interval: 100 });
    sr.reveal('.hero-image-container', { origin: 'right', delay: 600, distance: '50px' });

    // Menerapkan reveal pada section produk
    sr.reveal('.featured h2, .shop-all h2', { origin: 'top' });
    sr.reveal('.product-card', { interval: 150 });
    sr.reveal('.cta-banner', { scale: 0.9 });


    // 2. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');

    menuToggle.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
        menuToggle.classList.toggle('fa-bars');
        menuToggle.classList.toggle('fa-times');
    });

    mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            menuToggle.classList.remove('fa-times');
            menuToggle.classList.add('fa-bars');
        });
    });

    // 3. Add to Cart Functionality (Basic Feedback & Icon Update)
    const cartButtons = document.querySelectorAll('.add-to-cart-btn');
    const cartIcon = document.querySelector('.cart-icon');
    let itemCount = 0;

    cartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const originalText = e.target.textContent;
           
            // 3a. Update Button Feedback
            e.target.textContent = 'Added! ✨';
            e.target.style.backgroundColor = '#90EE90'; // Hijau muda

            // 3b. Update Cart Count and Icon
            itemCount++;
            cartIcon.setAttribute('data-item-count', itemCount);
            cartIcon.classList.add('has-items');
           
            // Animasi Bounce pada icon keranjang
            cartIcon.style.animation = 'none';
            void cartIcon.offsetWidth; // Trigger reflow
            cartIcon.style.animation = 'bounce 0.5s 1';


            // Mengembalikan tombol setelah 1.5 detik
            setTimeout(() => {
                e.target.textContent = originalText;
                e.target.style.backgroundColor = 'var(--color-cta-button)';
            }, 1500);

            console.log(`Item added. Total items: ${itemCount}`);
        });
    });
});
