document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link, .nav-cta');
    const backToTopBtn = document.getElementById('backToTop');
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    const productCards = document.querySelectorAll('.product-card');
    const ownerNameInput = document.getElementById('petOwnerName');

    // 1. เปิด-ปิดเมนูบนมือถือ (Mobile Hamburger Menu)
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // ปิดเมนูมือถืออัตโนมัติเมื่อคลิกลิงก์
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // 2. แสดงปุ่ม Back to Top เมื่อเลื่อนหน้าจอลงมา
    window.addEventListener('scroll', () => {
        if (window.scrollY > 350) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 3. เมื่อคลิกที่การ์ดสินค้า ให้เลื่อนไปที่ฟอร์มติดต่อและเติมชื่อหมวดสินค้าให้อัตโนมัติ
    productCards.forEach(card => {
        card.addEventListener('click', () => {
            const productName = card.getAttribute('data-product');
            if (productName && ownerNameInput) {
                ownerNameInput.value = `สนใจสอบถาม: ${productName} - `;
                setTimeout(() => {
                    ownerNameInput.focus();
                }, 600);
            }
        });
    });

    // 4. จัดการการส่งฟอร์มติดต่อด่วน
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('petOwnerName').value.trim();
            const phone = document.getElementById('petOwnerPhone').value.trim();

            if (name && phone) {
                formMessage.textContent = `ขอบคุณคุณ "${name}" ทีมงาน PetPal Hub ได้รับข้อมูลแล้ว และจะติดต่อกลับทาง ${phone} โดยเร็วที่สุดครับ!`;
                contactForm.reset();
            }
        });
    }
});