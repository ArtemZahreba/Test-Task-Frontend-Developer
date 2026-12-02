
// ==============================
// REGISTRATION
// ==============================

const registrationForm = document.querySelector('#registration-form');
const registrationSection = document.querySelector('#registration');
const deliverySection = document.querySelector('#delivery');

const phoneInput = document.querySelector('#phone');
const phoneError = document.querySelector('#phone-error');

const phoneRegex = /^\+?[\d\s().-]+$/;

function validatePhone() {
    if (!phoneInput) return true;

    const phoneValue = phoneInput.value.trim();
    const digits = phoneValue.replace(/\D/g, '');

    const isValid =
        phoneRegex.test(phoneValue) &&
        digits.length >= 7 &&
        digits.length <= 15;

    if (phoneValue.length > 0 && !isValid) {
        const message =
            'El valor introducido tiene un formato incorrecto';

        phoneInput.setCustomValidity(message);

        if (phoneError) {
            phoneError.textContent = message;
            phoneError.classList.add('is-visible');
        }
    } else {
        phoneInput.setCustomValidity('');

        if (phoneError) {
            phoneError.textContent = '';
            phoneError.classList.remove('is-visible');
        }
    }

    return isValid;
}

if (phoneInput) {
    phoneInput.addEventListener('input', validatePhone);

    phoneInput.addEventListener('blur', () => {
        if (phoneInput.value.trim()) {
            validatePhone();
        }
    });
}

if (registrationForm && registrationSection && deliverySection) {
    registrationForm.addEventListener('submit', (event) => {
        event.preventDefault();

        validatePhone();

        if (!registrationForm.checkValidity()) {
            registrationForm.reportValidity();
            return;
        }

        registrationSection.hidden = true;
        deliverySection.hidden = false;

        deliverySection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
}


// ==============================
// DELIVERY
// ==============================

const deliveryForm = document.querySelector('#delivery-form');
const deliveryContinue = document.querySelector('#delivery-continue');

const confirmationSection = document.querySelector('#confirmation');
const confirmationDate = document.querySelector('#confirmation-date');
const confirmationName = document.querySelector('#confirmation-name');
const confirmationEmail = document.querySelector('#confirmation-email');
const confirmationPhone = document.querySelector('#confirmation-phone');
const confirmationDeliveryName = document.querySelector('#confirmation-delivery-name');
const confirmationDeliveryDays = document.querySelector('#confirmation-delivery-days');

const deliveryOptions = document.querySelectorAll(
    'input[name="delivery"]'
);

if (deliveryContinue) {
    deliveryContinue.disabled = true;
}

// Активуємо кнопку після вибору доставки
deliveryOptions.forEach((option) => {
    option.addEventListener('change', () => {
        deliveryContinue.disabled = !document.querySelector(
            'input[name="delivery"]:checked'
        );
    });
});

// Перехід Delivery → Confirmation
if (deliveryForm) {
    deliveryForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const selectedDelivery = document.querySelector(
            'input[name="delivery"]:checked'
        );

        if (!selectedDelivery) return;

        // Отримуємо дані Registration
        const name = document.querySelector('#full-name').value;
        const email = document.querySelector('#email').value;
        const phone = document.querySelector('#phone').value;

        // Форматуємо поточну дату
        const today = new Date();

        const formattedDate = today.toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });

        // Заповнюємо Confirmation
        confirmationDate.textContent = formattedDate;
        confirmationName.textContent = name;
        confirmationEmail.textContent = email;
        confirmationPhone.textContent = phone;

        confirmationDeliveryName.textContent = selectedDelivery.value;
        confirmationDeliveryDays.textContent = selectedDelivery.dataset.days;

        // Перемикаємо блоки
        deliverySection.hidden = true;
        confirmationSection.hidden = false;

        confirmationSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
}

// ==============================
// CONFIRMATION
// ==============================

const confirmationContinue = document.querySelector(
    '#confirmation-continue'
);

if (confirmationContinue) {
    confirmationContinue.addEventListener('click', () => {
        console.log('Sweepstakes entry completed');

        // Тимчасово показуємо повідомлення про завершення
        alert('Thank you! Your entry has been submitted.');
    });
}