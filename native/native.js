const VALID_EMAIL = 'ivanovivan@gmail.com';
const VALID_PASSWORD = 'Ваня1234';

const form = document.querySelector('form');
const emailInput = document.getElementById('login');
const passwordInput = document.getElementById('password');
const rememberCheckbox = document.getElementById('question');
const emailError = document.getElementById('email-error');
const passwordError = document.getElementById('password-error');
const formStatus = document.getElementById('form-status');

function loadSavedUser() {
    const savedEmail = localStorage.getItem('userEmail') || sessionStorage.getItem('userEmail');
    
    if (savedEmail) {
        emailInput.value = savedEmail;
        formStatus.style.color = '#333';
        formStatus.textContent = `С возвращением, ${savedEmail}!`;
    }
}

loadSavedUser();

const setError = (input, errorSpan, message) => {
    input.classList.remove('error');
    void input.offsetWidth;
    input.classList.add('error');
    errorSpan.textContent = message;
};

const clearError = (input, errorSpan) => {
    input.classList.remove('error');
    errorSpan.textContent = '';
};

form.addEventListener('submit', (event) => {
    event.preventDefault();

    let isValid = true;
    formStatus.textContent = '';

    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const hasNumber = /\d/.test(passwordValue);

    if (emailValue === '') {
        setError(emailInput, emailError, 'Поле почты не может быть пустым');
        isValid = false;
    } else if (!emailPattern.test(emailValue)) {
        setError(emailInput, emailError, 'Введите корректную почту (например, ivan@mail.ru)');
        isValid = false;
    } else {
        clearError(emailInput, emailError);
    }

    if (passwordValue.length < 6) {
        setError(passwordInput, passwordError, 'Пароль должен быть не короче 6 символов');
        isValid = false;
    } else if (!hasNumber) {
        setError(passwordInput, passwordError, 'Добавьте в пароль хотя бы одну цифру');
        isValid = false;
    } else {
        clearError(passwordInput, passwordError);
    }

    if (isValid) {
        if (emailValue === VALID_EMAIL && passwordValue === VALID_PASSWORD) {
            formStatus.style.color = 'green';
            formStatus.textContent = `Добро пожаловать, ${emailValue}! Вход выполнен.`;

            if (rememberCheckbox.checked) {
                localStorage.setItem('userEmail', emailValue);
                sessionStorage.removeItem('userEmail');
            } else {
                sessionStorage.setItem('userEmail', emailValue);
                localStorage.removeItem('userEmail');
            }
        } else {
            formStatus.style.color = '#ff0000';
            formStatus.textContent = 'Неверный логин или пароль!';
            setError(emailInput, emailError, '');
            setError(passwordInput, passwordError, '');
        }
    } else {
        formStatus.style.color = '#ff0000';
        formStatus.textContent = 'Исправьте ошибки в форме выше';
    }
});

const visionToggle = document.getElementById('vision-toggle');
visionToggle.addEventListener('click', () => {
    const enabled = document.body.classList.toggle('high-contrast');
    visionToggle.setAttribute('aria-pressed', String(enabled));
});
