document.addEventListener('DOMContentLoaded', function () {
    const usernameInput = document.getElementById('landing-username');
    const passwordInput = document.getElementById('landing-password');
    const monthSelect = document.getElementById('MonthSelect');
    const daySelect = document.getElementById('DaySelect');
    const yearSelect = document.getElementById('YearSelect');
    const signupButton = document.getElementById('signup-submit');

    const maleBtn = document.getElementById('MaleButton');
    const femaleBtn = document.getElementById('FemaleButton');

    let selectedGender = null;

    function validateForm() {
        const username = usernameInput.value.trim();
        const password = passwordInput.value;
        const month = monthSelect.value;
        const day = daySelect.value;
        const year = yearSelect.value;

        const isValid =
            username !== '' &&
            password.length >= 8 &&
            month !== '' &&
            day !== '' &&
            year !== '';

        signupButton.disabled = !isValid;
        signupButton.style.cursor = isValid ? 'pointer' : 'not-allowed';
        signupButton.style.backgroundColor = isValid ? '#44aaff' : '#888';
    }

    usernameInput.addEventListener('input', validateForm);
    passwordInput.addEventListener('input', validateForm);
    monthSelect.addEventListener('change', validateForm);
    daySelect.addEventListener('change', validateForm);
    yearSelect.addEventListener('change', validateForm);

    // Gender button logic
    maleBtn.addEventListener('click', function () {
        selectedGender = 'male';
        maleBtn.style.backgroundColor = '#44aaff';
        femaleBtn.style.backgroundColor = '#2b2b2b';
    });

    femaleBtn.addEventListener('click', function () {
        selectedGender = 'female';
        femaleBtn.style.backgroundColor = '#ff66b2';
        maleBtn.style.backgroundColor = '#2b2b2b';
    });

    // Initial button state
    validateForm();
});